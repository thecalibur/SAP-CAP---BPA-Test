const cds = require('@sap/cds');

const { Scheduler } = require("@sap/jobs-client");

const jobSchedulerClient = require('./lib/jobSchedulerClient')

module.exports = cds.service.impl(async function (srv) {
    this.on("CallBPA", async (req) => {
        const bpa = await cds.connect.to("bpa");
        // console.log("BPA: ", bpa);

        console.log("oBPA: ", bpa);

        const payload = {
            definitionId: "us10.34b6fb2etrial.apitriggerdemocopy2.main",
            context: {
                
            }
        };

        try {
            const result = await bpa.tx(req).post(
                "/?environmentId=hung",
                payload,
                { "api-key": "g-RMX1WOOU3lI7oXF0Kh_hKaC9ccQZBf" }
            );

            console.log("Result: ", result)
            return result;
        } catch (err) {
            console.error("CallBPA failed:", err);
            req.reject(err.status || 500, err.message);
        }
    });

    this.on("getDataFromBPAFlowId", async (req) => {
        const bpa = await cds.connect.to("bpa");
        console.log("oBPA: ", bpa);
        const intanceId = "67abdc5e-23c5-4427-b75f-bac5c1901296";
        const payload = {};

        try {
            const result = await bpa.tx(req).get(
                "/67abdc5e-23c5-4427-b75f-bac5c1901296/context?environmentId=hung",
                payload,
                { "api-key": "g-RMX1WOOU3lI7oXF0Kh_hKaC9ccQZBf" }
            );
            console.log("Result: ", result)
            return result;
        } catch(err) {
            console.error("CallBPA failed:", err);
            req.reject(err.status || 500, err.message);
        }
    });

    this.on("testCallJob", async (req) => {
        // const scheduler = new Scheduler();

        // const job = {
        //     name: 'trigger-flow',
        //     action: 'https://34b6fb2etrial-dev-bpatest-srv.cfapps.us10-001.hana.ondemand.com/odata/v4/main/getDataFromBPAFlowId',
        //     scheduler: [
        //         {
        //             cron: 'now',
        //             type: 'cron'
        //         }
        //     ]
        // };

        // scheduler.createJob(job, (err, res) => {
        //     if (err) {
        //         console.error("Error creating job:", err);
        //     }

        //     console.log("Job created successfully:", res);
        // });

       const client = await jobSchedulerClient.getJobSchdulerClient();

       const jobId = "7594995";
       const scheduleId = "5e3af21f-6607-4659-bc12-b67e3ccac86b";

       await client.put(`/scheduler/jobs/${jobId}/schedules/${scheduleId}`, {
        active: true
       })

       return `Job ${jobId} re-triggered`;
    });
})