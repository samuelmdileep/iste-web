const express = require('express');
const router = express.Router();
const TeamMember = require('../models/TeamMember');
const auth = require('../middleware/auth');
// REMOVED: const upload = require('../config/upload'); // This line is no longer needed

// GET all/filtered team members (public)
router.get("/", async (req, res) => {
    try {
        const { memberType, sortBy, limit, skip } = req.query;
        let query = {};
        if (memberType) {
            query.memberType = memberType;
        }

        let sortOptions = {};
        if (sortBy === 'orderAsc') {
            sortOptions.order = 1;
        } else {
            sortOptions.createdAt = -1;
        }

        let teamMembersQuery = TeamMember.find(query).sort(sortOptions);

        if (limit) {
            teamMembersQuery = teamMembersQuery.limit(parseInt(limit));
        }
        if (skip) {
            teamMembersQuery = teamMembersQuery.skip(parseInt(skip));
        }

        const teamMembers = await teamMembersQuery.exec();
        const totalTeamMembers = await TeamMember.countDocuments(query);

        res.json({
            teamMembers,
            totalTeamMembers,
            hasMore: (parseInt(skip || 0) + teamMembers.length) < totalTeamMembers
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

// POST a new team member (admin only - expects imageUrl directly in body)
// REMOVED: upload.single('image') middleware from here
router.post("/", auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    // Now, imageUrl is expected directly from req.body
    const { name, role, bio, imageUrl, email, linkedin, memberType, order } = req.body;

    try {
        const newTeamMember = new TeamMember({ name, role, bio, imageUrl, email, linkedin, memberType, order });
        await newTeamMember.save();
        res.status(201).json(newTeamMember);
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

// PUT update team member by ID (admin only - expects imageUrl directly in body)
// REMOVED: upload.single('image') middleware from here
router.put("/:id", auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    // Now, imageUrl is expected directly from req.body
    const { name, role, bio, imageUrl, email, linkedin, memberType, order } = req.body;
    // updatedFields only contains data from req.body
    const updatedFields = { name, role, bio, imageUrl, email, linkedin, memberType, order };

    try {
        const updatedTeamMember = await TeamMember.findByIdAndUpdate(
            req.params.id,
            updatedFields,
            { new: true, runValidators: true }
        );

        if (!updatedTeamMember) {
            return res.status(404).json({ message: "Team member not found" });
        }

        res.json(updatedTeamMember);
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

// DELETE team member by ID (admin only) - This route remains the same
router.delete('/:id', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    try {
        const deletedTeamMember = await TeamMember.findByIdAndDelete(req.params.id);
        if (!deletedTeamMember) {
            return res.status(404).json({ message: "Team member not found" });
        }
        res.json({ message: "Team member deleted successfully" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;