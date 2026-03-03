'use server';

export async function fetchVideoInfo(url: string) {
  // Simulating fetching basic video info without AI
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    youtubeTitle: "YouTube Audio Content",
    youtubeDescription: "Audio extracted from YouTube video",
    thumbnailUrl: "https://picsum.photos/seed/tube/640/360"
  };
}

export async function simulateConversion() {
  // Simulate the audio processing time
  await new Promise((resolve) => setTimeout(resolve, 3000));
  
  // Return a mock download URL
  return {
    downloadUrl: "#"
  };
}
