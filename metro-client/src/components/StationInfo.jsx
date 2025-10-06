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
  // TODO: Implement state/setState for user loading feedback

  useEffect(() => {
    if (!stationName) return;

    // Reset previous info
    setInfo(null);

    async function fetchWikipediaInfo() {
      try {
        // Build Wikipedia query
        const baseName = stationName.slice(8);

        const query = encodeURIComponent(
          `${baseName.replace(/ /g, '_')}_Station`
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
        }
      } catch (err) {
        console.error('Wikipedia fetch failed:', err);
      }
    }

    fetchWikipediaInfo();
  }, [stationName]);

  if (!stationName) return null;

  return (
    <>
      <h3>{stationName}</h3>
      {info && (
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
