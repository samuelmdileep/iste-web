const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// const connectDB = require('./db'); [cite_start]// Import the connectDB function [cite: 1]
const connectDB = require('./config/db'); // Import the connectDB function from the config folder
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const eventRoutes = require('./routes/events');
const certificateRoutes = require('./routes/certificates'); // Import new routes for certificates [cite: 1]
const teamMemberRoutes = require('./routes/teamMembers'); // Import new routes for team members [cite: 1]

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Call the connectDB function [cite: 1]
connectDB();// Remove the direct mongoose.connect call [cite: 1]

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/certificates', certificateRoutes); // Mount certificate routes [cite: 1]
app.use('/api/team-members', teamMemberRoutes); // Mount team member routes [cite: 1]

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});