import express, { NextFunction, Request, Response } from "express";
import { stringController } from "./controller/controller";
import { ApplicationError } from "./internal/error";
import { StatusCodes } from "http-status-codes";

const app = express();

app.use(express.json());

const stringcontroller = new stringController();
app.use("/", stringcontroller['route']);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ApplicationError) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: err.message
        });
    }

    console.error(err);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        message: "Internal server error"
    });
});


app.get("/health", (req: Request, res: Response) => {
    res.status(StatusCodes.OK).json({ status: "ok" });
});

const PORT = process.env.PORT || 8112;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
