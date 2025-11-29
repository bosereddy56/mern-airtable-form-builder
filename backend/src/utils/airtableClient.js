const axios = require('axios');
async function airtableRequest({ accessToken, method='GET', url, data }) {
  return axios({ method, url, data, headers: { Authorization: `Bearer ${accessToken}` } }).then(r=>r.data);
}
module.exports = { airtableRequest };
