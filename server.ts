import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { initialServices, initialReviews, initialGallery } from './src/data/mockData';
import { Review, QuotePayload, ContactPayload } from './src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store
  let services = [...initialServices];
  let reviews: Review[] = [...initialReviews];
  let gallery = [...initialGallery];
  let quotes: (QuotePayload & { id: number; created_at: string })[] = [];
  let contacts: (ContactPayload & { id: number; created_at: string })[] = [];

  // API endpoints
  app.get('/api/services', (req, res) => {
    res.json(services);
  });

  app.get('/api/services/:slug', (req, res) => {
    const service = services.find(s => s.slug === req.params.slug);
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  });

  app.get('/api/reviews', (req, res) => {
    res.json(reviews);
  });

  app.post('/api/reviews', (req, res) => {
    const { customer_name, rating, location, service, comment } = req.body;
    if (!customer_name || !comment) {
      return res.status(400).json({ error: 'Name and review comment are required.' });
    }
    const newReview: Review = {
      id: Date.now(),
      customer_name: customer_name.trim(),
      rating: Number(rating) || 5,
      location: location ? location.trim() : 'Houston, TX',
      service: service ? service.trim() : undefined,
      comment: comment.trim(),
      created_at: new Date().toISOString().split('T')[0]
    };
    reviews.unshift(newReview);
    res.status(201).json(newReview);
  });

  app.get('/api/gallery', (req, res) => {
    res.json(gallery);
  });

  app.post('/api/quotes', (req, res) => {
    const { name, phone, email, service, address, preferred_date, message } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' });
    }
    const newQuote = {
      id: Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : undefined,
      service: service ? service.trim() : undefined,
      address: address ? address.trim() : undefined,
      preferred_date: preferred_date || undefined,
      message: message ? message.trim() : undefined,
      created_at: new Date().toISOString()
    };
    quotes.unshift(newQuote);
    console.log('[Quote Received]:', newQuote);
    res.status(201).json({ success: true, message: 'Quote request received. We will contact you shortly.', quote: newQuote });
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    const newContact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : undefined,
      message: message.trim(),
      created_at: new Date().toISOString()
    };
    contacts.unshift(newContact);
    console.log('[Contact Message Received]:', newContact);
    res.status(201).json({ success: true, message: 'Message received. We will get back to you shortly.', contact: newContact });
  });

  // Static assets from public folder
  const publicPath = path.join(process.cwd(), 'public');
  app.use(express.static(publicPath));

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
