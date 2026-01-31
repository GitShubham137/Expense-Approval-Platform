import { pool, query } from "../config/db.js";

export const createUser = async (req, res) => {
    const client = pool.connect();
    try{

        const { name, email, password, role } = req.body;

        const query = `insert into users where name=$1, email=$2, password=$3, role=$4;`;
        const values = [name, email, password, role];

        await client.query(query, values);

        return res.status(200).json({
        message: "Success"
    })
    } catch(error) {
        return res.status(500).json({
            error: error,
            message: "Something went wrong" });
    }
}


 
