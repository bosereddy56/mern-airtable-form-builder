import React from 'react';
export default function Login(){
  // Minimal: show OAuth button example
  const oauthUrl = `https://airtable.com/oauth2/v1/authorize?response_type=code&client_id=${process.env.REACT_APP_AIRTABLE_CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.REACT_APP_OAUTH_REDIRECT)}`;
  return (<div style={{padding:20}}>
    <h2>Login (Airtable OAuth)</h2>
    <p>Click to start OAuth. In production wire the backend callback to exchange code for tokens.</p>
    <a href={oauthUrl}><button>Login with Airtable</button></a>
  </div>);
}
