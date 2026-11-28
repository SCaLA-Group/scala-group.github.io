# frozen_string_literal: true
# Cache DOI-matched OpenAlex counts; Jekyll builds and visitors need no network access.
require 'bibtex'
require 'date'
require 'json'
require 'net/http'
require 'uri'

ROOT = File.expand_path('..', __dir__)
CITATION_OUTPUT = File.join(ROOT, '_data/publication_citations.json')

def citation_doi(entry)
  doi = entry[:doi].to_s.strip.sub(%r{\Ahttps?://(?:dx\.)?doi\.org/}i, '').downcase
  doi = "10.48550/arxiv.#{entry[:arxiv].to_s.strip.downcase}" if doi.empty? && !entry[:arxiv].to_s.strip.empty?
  doi
end

def fetch_counts(dois)
  uri = URI('https://api.openalex.org/works')
  uri.query = URI.encode_www_form(filter: "doi:#{dois.join('|')}", select: 'id,doi,display_name,cited_by_count', 'per-page': 100)
  request = Net::HTTP::Get.new(uri)
  request['User-Agent'] = 'SCaLA-publication-citations/1.0 (https://scala-group.github.io/)'
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 10, read_timeout: 30) { |http| http.request(request) }
  raise "OpenAlex returned HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)

  data = JSON.parse(response.body)
  raise 'Invalid OpenAlex results' unless data['results'].is_a?(Array)

  data['results'].to_h do |work|
    doi = work['doi'].to_s.sub(%r{\Ahttps?://doi\.org/}i, '').downcase
    count = work['cited_by_count']
    raise 'Invalid citation count or work ID' unless count.is_a?(Integer) && count >= 0 && work['id'].to_s.match?(%r{\Ahttps://openalex\.org/W\d+\z})

    [doi, { 'doi' => doi, 'count' => count, 'url' => work['id'], 'title' => work['display_name'], 'checked_at' => Date.today.iso8601 }]
  end
end

if $PROGRAM_NAME == __FILE__
  entries = BibTeX.open(File.join(ROOT, '_bibliography/papers.bib')).entries.values
  requested = entries.to_h { |entry| [entry.key.to_s, citation_doi(entry)] }.reject { |_, doi| doi.empty? }
  old = File.exist?(CITATION_OUTPUT) ? JSON.parse(File.read(CITATION_OUTPUT)).fetch('papers', {}) : {}
  fetched = {}
  failed_dois = []
  requested.values.uniq.each_slice(20) do |batch|
    begin
      fetched.merge!(fetch_counts(batch))
    rescue StandardError => e
      warn "#{e.message}; retaining previously verified counts for this batch."
      failed_dois.concat(batch)
    end
  end
  # Never replace an existing cache with an empty result after a complete outage.
  abort 'No DOI matches retrieved; existing cache left unchanged.' if fetched.empty?

  papers = {}
  unmatched = []
  requested.each do |key, doi|
    if fetched[doi]
      papers[key] = fetched[doi]
    elsif old[key] && old[key]['doi'] == doi && failed_dois.include?(doi)
      papers[key] = old[key] # Preserve its original checked_at date, never label stale data as fresh.
    else
      unmatched << key # Missing/secondary DOI matches are unknown, not zero citations.
    end
  end
  output = { 'source' => 'OpenAlex', 'last_attempted' => Date.today.iso8601, 'papers' => papers, 'unmatched' => unmatched }
  temporary = "#{CITATION_OUTPUT}.tmp"
  File.write(temporary, JSON.pretty_generate(output) + "\n")
  File.rename(temporary, CITATION_OUTPUT)
  puts "Cached #{papers.length}/#{entries.length} publications; #{unmatched.length} unmatched DOI records, #{failed_dois.length} failed lookups."
  exit 1 unless failed_dois.empty?
end
