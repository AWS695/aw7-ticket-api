import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    channelId: { type: String, required: true },
    guildId: { type: String, required: true },
    status: { type: String, default: "open" },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Ticket", TicketSchema);