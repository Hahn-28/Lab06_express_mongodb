import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
  async createPost(userId, postData) {
    // Si hay userId, verificar que el usuario existe
    let userData = null;
    if (userId) {
      userData = await userRepository.findById(userId);
      if (!userData) throw new Error("Usuario no encontrado");
    }

    // Procesar hashtags si vienen como string
    if (postData.hashtags && typeof postData.hashtags === "string") {
      postData.hashtags = postData.hashtags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag);
    }

    const postToCreate = {
      title: postData.title,
      content: postData.content,
      hashtags: postData.hashtags || [],
      imageUrl: postData.imageUrl || null,
      user: userId || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return await postRepository.create(postToCreate);
  }

  async getPosts() {
    return await postRepository.findAll();
  }

  async getPostsByUser(userId) {
    return await postRepository.findByUser(userId);
  }

  async updatePost(postId, postData) {
    // Procesar hashtags si vienen como string
    if (postData.hashtags && typeof postData.hashtags === "string") {
      postData.hashtags = postData.hashtags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag);
    }

    // Si hay userId, verificar que el usuario existe
    if (postData.user) {
      const userData = await userRepository.findById(postData.user);
      if (!userData) throw new Error("Usuario no encontrado");
    }

    const updateData = {
      title: postData.title,
      content: postData.content,
      hashtags: postData.hashtags || [],
      imageUrl: postData.imageUrl || null,
      user: postData.user || null,
      updatedAt: new Date(),
    };

    return await postRepository.update(postId, updateData);
  }

  async deletePost(postId) {
    return await postRepository.delete(postId);
  }
}

export default new PostService();
