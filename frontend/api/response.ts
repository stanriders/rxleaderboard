// fetch only rejects on network failures, so error statuses have to be turned into rejections here
export const readJson = (response: Response) => {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  return response.json();
};
