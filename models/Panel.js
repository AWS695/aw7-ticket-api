import mongoose from "mongoose";

const PanelSchema = new mongoose.Schema({
    guildId: { type: String, required: true },
    channelId: { type: String, required: true },
    messageId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    buttonLabel: { type: String, required: true },
    buttonStyle: { type: String, default: "PRIMARY" },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Panel", PanelSchema);