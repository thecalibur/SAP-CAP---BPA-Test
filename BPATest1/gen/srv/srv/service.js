const cds = require('@sap/cds');

module.exports = cds.service.impl(async function (srv) {
    this.on("CallBPA", async (req) => {
        const bpa = await cds.connect.to("bpa");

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
})