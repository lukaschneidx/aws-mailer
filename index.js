const AWS = require('aws-sdk');

AWS.config.update({
  accessKeyId: 'AKIA3SW5V2CD5VWWRKE3',
  secretAccessKey: '3YGLv70DZ3D5JH3DHnBsTeOknaYPeg&mL2Yzhk2k',
  region: 'eu-west-1'
});

const ses = new AWS.SES();

ses.sendEmail({
  Source: 'my-mail',
  Destination: {ToAddresses: ['ToMail']},
  Message: {
    Subject: {Data: 'mail-subject'},
    Body: {Text:{Data: 'mail-body'}}
  }
})
  .promise()
  .then(() => console.log('Email sent'))
  .catch(console.error)



const db = new AWS.DynamoDB();

async function list() {
  const tables = await db.listTables().promise();
  return tables.TableNames
}






