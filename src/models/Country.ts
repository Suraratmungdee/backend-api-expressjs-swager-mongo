import { getModelForClass, prop } from "@typegoose/typegoose";

export class Country {
    @prop({ type: String, required: true })
    name!: string;

    @prop({ type: String, required: true, unique: true })
    code!: string;
}

export const CountryModel = getModelForClass(Country);
