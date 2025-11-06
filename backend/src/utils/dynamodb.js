const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, GetCommand, QueryCommand, ScanCommand, UpdateCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

class DynamoDBService {
  async put(tableName, item) {
    const command = new PutCommand({
      TableName: tableName,
      Item: item
    });
    return await docClient.send(command);
  }

  async get(tableName, key) {
    const command = new GetCommand({
      TableName: tableName,
      Key: key
    });
    const result = await docClient.send(command);
    return result.Item;
  }

  async query(tableName, keyConditionExpression, expressionAttributeValues, indexName = null) {
    const params = {
      TableName: tableName,
      KeyConditionExpression: keyConditionExpression,
      ExpressionAttributeValues: expressionAttributeValues
    };
    
    if (indexName) {
      params.IndexName = indexName;
    }

    const command = new QueryCommand(params);
    const result = await docClient.send(command);
    return result.Items;
  }

  async scan(tableName, filterExpression = null, expressionAttributeValues = null) {
    const params = { TableName: tableName };
    
    if (filterExpression) {
      params.FilterExpression = filterExpression;
      params.ExpressionAttributeValues = expressionAttributeValues;
    }

    const command = new ScanCommand(params);
    const result = await docClient.send(command);
    return result.Items;
  }

  async update(tableName, key, updateExpression, expressionAttributeValues) {
    const command = new UpdateCommand({
      TableName: tableName,
      Key: key,
      UpdateExpression: updateExpression,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW'
    });
    const result = await docClient.send(command);
    return result.Attributes;
  }
}

module.exports = new DynamoDBService();
