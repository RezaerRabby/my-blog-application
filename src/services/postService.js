


import apiClient from "./apiClient";

export const postService = {
  getPosts: () => apiClient({ endpoint: "/posts" }),

  getPost: (id) => apiClient({ endpoint: `/posts/${id}` }),

  createPost: (data) =>
    apiClient({
      endpoint: "/posts",
      method: "POST",
      body: data,
    }),

  updatePost: (id, data) =>
    apiClient({
      endpoint: `/posts/${id}`,
      method: "PUT",
      body: data,
    }),

  deletePost: (id) =>
    apiClient({
      endpoint: `/posts/${id}`,
      method: "DELETE",
    }),
};