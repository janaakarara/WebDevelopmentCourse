// Switch between the Postman mock server (Lab 7) and the real Express backend (Lab 8).
const MOCK_SERVER_URL = "https://2ed0ede1-ed65-4a97-870c-896daa36b457.mock.pstmn.io"; // <-- replace with YOUR Postman mock URL
const LOCAL_SERVER_URL = "http://localhost:3000";
const BASE_URL = LOCAL_SERVER_URL; // set to LOCAL_SERVER_URL for the integration check

const request = async (path, options) => {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }
  return response.json();
};

const jsonOptions = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const getAllPosts = async () => {
  try {
    return await request("/posts");
  } catch (error) {
    console.error("getAllPosts failed:", error);
    throw error;
  }
};

export const getPostDetails = async (postId) => {
  try {
    // The API has no GET /posts/:id route, so the post is looked up in the full list.
    const [posts, comments] = await Promise.all([
      request("/posts"),
      request(`/posts/${postId}/comments`),
    ]);
    const post = posts.find((p) => String(p.id) === String(postId));
    if (!post) throw new Error(`Post ${postId} not found`);
    return { post, comments };
  } catch (error) {
    console.error(`getPostDetails failed for post ${postId}:`, error);
    throw error;
  }
};

export const createNewPost = async (newPostData) => {
  try {
    return await request("/posts", jsonOptions("POST", newPostData));
  } catch (error) {
    console.error("createNewPost failed:", error);
    throw error;
  }
};

export const updatePost = async (postId, updatedData) => {
  try {
    return await request(`/posts/${postId}`, jsonOptions("PUT", updatedData));
  } catch (error) {
    console.error(`updatePost failed for post ${postId}:`, error);
    throw error;
  }
};

export const deletePost = async (postId) => {
  try {
    return await request(`/posts/${postId}`, { method: "DELETE" });
  } catch (error) {
    console.error(`deletePost failed for post ${postId}:`, error);
    throw error;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    return await request(
      `/posts/${postId}/comments`,
      jsonOptions("POST", newCommentData)
    );
  } catch (error) {
    console.error(`createNewComment failed for post ${postId}:`, error);
    throw error;
  }
};
