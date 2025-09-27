import Post from "../models/Post.js";

class PostRepository {
  async create(post) {
    const newPost = {
      ...post,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return await Post.create(newPost);
  }

  async findAll() {
    return await Post.find().populate("user");
  }

  async findByUser(userId) {
    return await Post.find({ user: userId }).populate("user");
  }

  async update(postId, postData) {
    const updatedPost = {
      ...postData,
      updatedAt: new Date(),
    };
    return await Post.findByIdAndUpdate(postId, updatedPost, { new: true });
    // { new: true } => devuelve el post actualizado en vez del antiguo
  }

  async delete(postId) {
    return await Post.findByIdAndDelete(postId);
  }
}

export default new PostRepository();
