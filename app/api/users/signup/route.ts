import { connection } from "@/app/dbConfig/dbConfig";
import User from "@/app/models/userModel";
import { NextRequest , NextResponse } from "next/server";
import bcrypt from "bcryptjs";

connection();

export async function POST(request: NextRequest) {
  try {
    // console.log("HELLO");

    const reqBody = await request.json();
    const {username , email , password} = reqBody;

    const user = await User.findOne({email});

    if(user){
        return NextResponse.json(
            {error: "User already exists"},
            {
                status: 400
            }
        )
    }

    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password , salt);
    const newUser = new User({
        username,
        email ,
        password: hashpassword
    });

    const saveUser = await newUser.save();

    return NextResponse.json({
      message: "User created successfully",
      success: true,
      data: saveUser,
    },
    {
        status: 201
    } 
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}