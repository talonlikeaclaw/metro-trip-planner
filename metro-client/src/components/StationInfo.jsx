import { useEffect, useState } from 'react';

/**
 * Removes any HTML tags from a given string and returns plain text.
 *
 * @param {string} str - The input string that contains HTML tags.
 * @returns {string|boolean} - The plain text version of the string, or false if null/empty.
 *
 * @source GeeksforGeeks:
 * https://www.geeksforgeeks.org/
 * javascript-how-to-strip-out-html-tags-from-a-string-using-javascript/
 */
function removeTags(str) {
  if (str === null || str === '') return false;
  else str = str.toString();

  // Regular expression to identify HTML tags in
  // the input string. Replacing the identified
  // HTML tag with a null string.
  return str.replace(/(<([^>]+)>)/gi, '');
}

export default function StationInfo({ stationName }) {
  const [info, setInfo] = useState(null);
  const [status, setStatus] = useState('waiting');

  useEffect(() => {
    if (!stationName) return;

    // Reset previous info
    setStatus('loading');
    setInfo(null);

    async function fetchWikipediaInfo() {
      try {
        // Build Wikipedia query
        const baseName = stationName.slice(8);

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
  }, [stationName]);

  if (!stationName) return null;

  return (
    <>
      <h3>{stationName}</h3>

      {status === 'loading' && <p>Loading Wikipedia info...</p>}

      {status === 'error' && (
        <p style={{ color: 'red' }}>Failed to load Wikipedia info.</p>
      )}

      {status === 'no-results' && <p>No Wikipedia page found for this station.</p>}

      {info && status === 'success' && (
        <>
          <p>{removeTags(info.snippet)}</p>
          <a href={info.pageUrl} target="_blank" rel="noreferrer">
            Read more on Wikipedia
          </a>
        </>
      )}
    </>
  );
}
