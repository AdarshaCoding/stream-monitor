const DEFAULT_CHANNELS_URL =
  "https://dev.channel2.lgtvcommon.com/metadata/channels?countryCode=DE&deviceType=TV&providerName=All&channelMapId=All&channelNumber=&channelId=&channelName=";

export async function fetchChannels(token, url = DEFAULT_CHANNELS_URL) {
  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(
      `Failed to fetch channels (${res.status}): ${res.statusText}`,
    );
  }

  return res.json();
}
