const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const eventRoutes = require('./routes/events');
const certificateRoutes = require('./routes/certificates');
const teamMemberRoutes = require('./routes/teamMembers');

dotenv.config();

const app = express();

// Add CORS middleware
app.use(cors({
  origin: ['https://iste-mace-website-frontend.onrender.com', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

// Call the connectDB function
connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/team-members', teamMemberRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});