import { connection } from "@/app/dbConfig/dbConfig";
import bcryptjs from "bcryptjs";
import User from "@/app/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";


connection();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;

        //check user
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json(
                {
                    error: "User Not Found"
                },
                { status: 400 }
            )
        }

        const validPassword = await bcryptjs.compare(password, user.password);

        if (!validPassword) {
            return NextResponse.json(
                { error: "Password is not correct" },
                { status: 401 }
            )
        }

        const tokenData = {
            id: user._id,
            username: user.username,
            password: user.password,
            isAdmin: user.isAdmin
        };


        const token = jwt.sign(
            tokenData,
            process.env.TOKEN_SECRET,
            {
                expiresIn: "1d"
            }
        );



        const response = NextResponse.json({
            message: "Login Successful",
            success: true,
        });

        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        return response;



    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}