export const mockDownload = async (url: string): Promise<void> => {
  console.log(`Mock downloading from URL: ${url}`);
  return new Promise((resolve) => setTimeout(resolve, 1000));
}