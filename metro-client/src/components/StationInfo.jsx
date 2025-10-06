import { useEffect, useState } from 'react';

export default function StationInfo({ stationName }) {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!stationName) return;

    // Reset previous info
    setInfo(null);

    // Build Wikipedia query
    const query = encodeURIComponent(
      `${stationName.replace(/ /g, '_')}_Station`
    );

    const url =
      `https://en.wikipedia.org/w/api.php` +
      `?action=query&format=json&origin=*` +
      `&list=search&formatversion=2&srsearch=${query}`;

    const options = {
      headers: { 'Api-User-Agent': 'talon.dunbar@dawsoncollege.qc.ca' },
    };

    const req = new Request(url, options);

    fetch(req)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${r.status}`);
        return res.json();
      })
      .then((data) => {
        const first = data?.query?.search?.[0];
        setInfo({
          title: first.title,
          snippet: first.snippet,
          pageUrl: `https://en.wikipedia.org/?curid=${first.pageid}`,
        });
      })
      .catch((err) => {
        console.error('Wikipedia fetch failed:', err);
      });
  }, [stationName]);

  if (!stationName) return null;

  // TODO: Remove HTML before displaying info.snippet
  return (
    <>
      <h3>{stationName}</h3>
      {info && (
        <>
          <p>{info.snippet}</p>
          <a href={info.pageUrl} target="_blank" rel="noreferrer">
            Read more on Wikipedia
          </a>
        </>
      )}
    </>
  );
}
