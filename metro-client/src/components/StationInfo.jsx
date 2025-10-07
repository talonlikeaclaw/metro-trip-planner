import { useEffect, useState } from 'react';
import './Map.css';

/**
 * Safely removes HTML tags and decodes entities from a string.
 *
 * @param {string} html - The HTML string to sanitize.
 * @returns {string} - Plain text with HTML tags removed and entities decoded.
 * @source MDN Web Docs & Stackoverflow
 * https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations
 * https://stackoverflow.com/questions/7394748/
 * whats-the-right-way-to-decode-a-string-that-has-special-html-entities-in-it/7394787#7394787
 */
function sanitizeHtml(html) {
  if (!html) return '';

  const temp = document.createElement('div');
  temp.innerHTML = html;
  return temp.textContent.trim();
}

export default function StationInfo({ station }) {
  const [info, setInfo] = useState(null);
  const [status, setStatus] = useState('waiting');

  useEffect(() => {
    if (!station) return;

    // Reset previous info
    setStatus('loading');
    setInfo(null);

    async function fetchWikipediaInfo() {
      try {
        // Build Wikipedia query
        const baseName = station.name.slice(8);

        const query = encodeURIComponent(
          `${baseName.replace(/ /g, '_')}_Station_Montreal_Metro`
        );

        const url =
          `https://en.wikipedia.org/w/api.php` +
          `?action=query&format=json&origin=*` +
          `&list=search&formatversion=2&srsearch=${query}`;

        const options = {
          headers: { 'Api-User-Agent': 'talon.dunbar@dawsoncollege.qc.ca' },
        };

        const res = await fetch(url, options);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        const first = data?.query?.search?.[0];

        if (first) {
          setInfo({
            title: first.title,
            snippet: first.snippet,
            pageUrl: `https://en.wikipedia.org/?curid=${first.pageid}`,
          });
          setStatus('success');
        } else {
          setStatus('no-results');
        }
      } catch (err) {
        console.error('Wikipedia fetch failed:', err);
        setStatus('error');
      }
    }

    fetchWikipediaInfo();
  }, [station]);

  if (!station.name) return null;
  return (
    <>
      <section
        className="station-info"
        style={{
          border: '5px solid ' + station.line.toLowerCase(),
        }}
      >
        <h3 style={{ color: station.line.toLowerCase() }}>{station.name}</h3>

        {status === 'loading' && <p>Loading Wikipedia info...</p>}

        {status === 'error' && (
          <p style={{ color: 'red' }}>Failed to load Wikipedia info.</p>
        )}

        {status === 'no-results' && (
          <p>No Wikipedia page found for this station.</p>
        )}

        {info && status === 'success' && (
          <>
            <p>{sanitizeHtml(info.snippet)}</p>
            <a href={info.pageUrl} target="_blank" rel="noreferrer">
              Read more on Wikipedia
            </a>
          </>
        )}
      </section>
    </>
  );
}
