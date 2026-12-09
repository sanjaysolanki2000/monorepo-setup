import express from "express";
import { formateCurrency } from "utils";
const app = express();
const PORT = 5001;

app.get("/", (req, res) => {

    const amount = 290.90;
    res.status(200).json(
        {
            amount: formateCurrency(amount)
        }
    )

});


app.listen(PORT, () => {
    console.log(`The server has started at ${PORT}`);
})
