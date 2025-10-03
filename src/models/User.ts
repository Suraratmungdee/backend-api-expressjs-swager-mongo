import { getModelForClass, prop } from "@typegoose/typegoose";
import type { Ref } from "@typegoose/typegoose";
import { Country } from "./Country.js";

export class User {
    @prop({ type: String, required: true })
    name!: string;

    @prop({ type: String, required: true, unique: true })
    email!: string;

    @prop({ type: String, required: true })
    password!: string;

    @prop({ ref: () => Country })
    country!: Ref<Country>;
}

export const UserModel = getModelForClass(User);
