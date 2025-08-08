require('dotenv').config();
const express = require('express');
const AWS = require('aws-sdk');

const app = express();
const port = process.env.PORT || 3000;

AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const lambda = new AWS.Lambda();

app.get('/invoke', async (req, res) => {
  try {
    const params = {
      FunctionName: process.env.LAMBDA_ARN,
      Payload: JSON.stringify({})
    };
    const result = await lambda.invoke(params).promise();
    res.send(result.Payload);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/', (req, res) => {
  res.send('App is running!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
