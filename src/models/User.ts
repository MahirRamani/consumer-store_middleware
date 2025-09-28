import mongoose, { Document, Schema } from 'mongoose';
import { DASHBOARD_TABS, AdminTabId, ALL_TAB_IDS } from '@/lib/config/dashboardConfig';
import { ROLES, AppRole } from '@/lib/config/rolesConfig';

// Extract role IDs for MongoDB enum validation
const roleIds = Object.values(ROLES).map(role => role.id);

export interface IUser extends Document {
    username: string;
    password: string;
    role: AppRole;
    allowedTabs: AdminTabId[];
}

const UserSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        minlength: [3, "Username must be at least 3 characters long."],
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: [6, "Password must be at least 6 characters long."]
    },

    role: {
        type: String,
        enum: roleIds,
        required: true
    },

    allowedTabs: [{
        type: String,
        enum: ALL_TAB_IDS
    }]
});

// Validation to ensure at least one tab
UserSchema.pre('save', function (next) {
    if (this.allowedTabs.length === 0) {
        return next(new Error("User must have at least one allowed tab."));
    }
    next();
});

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);