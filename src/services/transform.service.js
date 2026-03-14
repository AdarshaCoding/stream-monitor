export function extractChannelDetails(channels) {
  if (!channels?.data) return [];

  return channels.data.map((channel) => ({
    countryCode: channel.countryCode,
    channelId: channel.channelId,
    channelName: channel.channelName,
    cpName: channel.cpName,
    mediaURL: channel.mediaUrl,
  }));
}
