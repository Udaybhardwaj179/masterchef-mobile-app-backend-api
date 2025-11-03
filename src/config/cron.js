import cron from "cron";
import https from "https";

const job = new cron.CronJob("*/1 * * * *", function(){
    https.get(process.env.API_URL, (res)=>{
        if(res.statusCode === 200)console.log("Cron job executed successfully");
        else console.log("Cron job failed with status code:", res.statusCode);
    })
    .on("error", (err)=>{
        console.error("Error executing cron job:", err);
    });
})
export default job;