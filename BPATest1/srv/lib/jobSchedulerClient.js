const axios = require('axios');
const xsenv = require('@sap/xsenv');

xsenv.loadEnv();

async function getJobSchdulerClient() {
    const services = xsenv.getServices({
        jobscheduler : { label: 'jobscheduler' }
    });

    const { uaa } = services.jobscheduler;
    const apiUrl = services.jobscheduler.url;

    const tokenRes = await axios.post(
        `${uaa.url}/oauth/token`,
        'grant_type=client_credentials',
        {
            auth: { username: uaa.clientid, password: uaa.clientsecret },
            header: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }
    );

    const token = tokenRes.data.access_token;

    return axios.create({
        baseURL: apiUrl,
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
}

module.exports = { getJobSchdulerClient }