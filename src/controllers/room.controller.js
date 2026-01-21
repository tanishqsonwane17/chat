const roomModel = require('../models/room.model');
const calculateDistance = require('../utils/calculateDistance');

async function createRoom(req, res) {
    try {
        const { lat, lng } = req.body;

        if (!lat || !lng) {
            return res.status(400).json({ message: "lat and lng are required" });
        }

        const roomId = Math.random().toString(36).slice(2, 8);

        const newRoom = await roomModel.create({
            roomId,
            lat,
            lng,
            radius: 5
        });

        return res.json({
            link: `http://localhost:3000/room/join/${newRoom.roomId}`,
            room: newRoom
        });

    } catch (error) {
        console.log("Error creating room:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

async function joinRoom(req, res) {
    try {
        const { roomId } = req.params;
        const { lat, lng } = req.body;

        if (!lat || !lng) {
            return res.status(400).json({ message: "lat and lng are required" });
        }

        const room = await roomModel.findOne({ roomId });

        if (!room) {
            return res.json({ allowed: false, message: "Room not found" });
        }

        const distance = calculateDistance(
            lat,
            lng,
            room.lat,
            room.lng
        );

        const allowed = distance <= room.radius;

        return res.json({
            allowed,
            distance,
            radius: room.radius,
            room
        });

    } catch (error) {
        console.log("Error joining room:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

module.exports = { createRoom, joinRoom };
