import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request,Response, NextFunction } from "express";

@Injectable() 
export class LoggerMiddleware implements NestMiddleware {
  use (
    req: Request,
    res: Response,
    Next: NextFunction,
  ) {
    console.log(`${req.method} ${req.originalUrl}`);
    Next();
  }
}