import userRepository from "../repositories/userRepository.js";
import postService from "../services/postService.js";

class PostController {
  async create(req, res) {
    try {
      // Obtener el userId del formulario
      const userId = req.body.userId || null;
      const post = await postService.createPost(userId, req.body);
      res.redirect("/posts"); // Redireccionar de vuelta a la lista de posts
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      const users = await userRepository.findAll(); // Obtener todos los usuarios
      res.render("posts", { posts, users }); // Pasar posts y usuarios a la vista
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || null;
      const updateData = { ...req.body };
      if (userId) {
        updateData.user = userId;
      }
      const updatedPost = await postService.updatePost(id, updateData);
      res.redirect("/posts"); // Redireccionar de vuelta a la lista de posts
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await postService.deletePost(id);
      res.redirect("/posts"); // Redireccionar de vuelta a la lista de posts
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default new PostController();
