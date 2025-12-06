import express from 'express';
import Blog from '../models/Blog.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all published blogs (public)
router.get('/', optionalAuth, async (req, res) => {
     try {
          const { category, search, tag } = req.query;
          const query = { isPublished: true };

          if (category) query.category = category;
          if (tag) query.tags = tag;
          if (search) {
               query.$or = [
                    { title: { $regex: search, $options: 'i' } },
                    { titleHindi: { $regex: search, $options: 'i' } },
                    { content: { $regex: search, $options: 'i' } }
               ];
          }

          const blogs = await Blog.find(query)
               .populate('author', 'name')
               .sort({ publishedAt: -1, createdAt: -1 });
          
          res.json(blogs);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single blog by slug
router.get('/slug/:slug', optionalAuth, async (req, res) => {
     try {
          const blog = await Blog.findOne({ slug: req.params.slug, isPublished: true })
               .populate('author', 'name');
          
          if (!blog) {
               return res.status(404).json({ message: 'Blog not found' });
          }
          
          // Increment views
          blog.views += 1;
          await blog.save();
          
          res.json(blog);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single blog by ID (admin can see unpublished)
router.get('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const blog = await Blog.findById(req.params.id)
               .populate('author', 'name');
          
          if (!blog) {
               return res.status(404).json({ message: 'Blog not found' });
          }
          
          res.json(blog);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Create blog (admin only)
router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const blogData = {
               ...req.body,
               author: req.user._id,
               slug: req.body.slug || req.body.title.toLowerCase().replace(/\s+/g, '-')
          };
          
          if (blogData.isPublished) {
               blogData.publishedAt = new Date();
          }
          
          const blog = await Blog.create(blogData);
          res.status(201).json(blog);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update blog (admin only)
router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const blog = await Blog.findById(req.params.id);
          if (!blog) {
               return res.status(404).json({ message: 'Blog not found' });
          }

          if (req.body.isPublished && !blog.isPublished) {
               req.body.publishedAt = new Date();
          }

          const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
          res.json(updatedBlog);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Delete blog (super_admin only)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          await Blog.findByIdAndDelete(req.params.id);
          res.json({ message: 'Blog deleted successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;

