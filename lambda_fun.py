import json
import urllib.parse
import boto3

print('Loading function')

s3 = boto3.resource('s3')
dbClient = boto3.client('dynamodb')

def lambda_handler(event, context):
    # print("Received event: " + json.dumps(event, indent=2))

    # Get the object from the event and show its content type
    bucket = event['Records'][0]['s3']['bucket']['name']
    print(bucket)
    key = urllib.parse.unquote_plus(event['Records'][0]['s3']['object']['key'], encoding='utf-8')
    print(key)
    print("now with the s3 trigger, this time for sure lastcheck")
    
    try:
        # print all items in bucekt
        sizeSum = 0
        my_bucket = s3.Bucket(bucket)
        print(my_bucket)
        for obj in my_bucket.objects.all():
            obj_key = obj.key
            obj_summary = s3.ObjectSummary(bucket,obj_key)
            obj_size = obj_summary.size
            sizeSum += obj_size
            print(obj_key)
    except Exception as e:
        print(e)
        
    print(f"total user size {sizeSum}")
    
    # check db for capacity
    print("fuck your bitch")
    data = dbClient.query(
        TableName = "User",
        KeyConditionExpression = "user_id = :value",
        ExpressionAttributeValues = {
            ":value" : {
                "N" : "0"
            }
        }
    )
    
    res = {
      'statusCode': 200,
      'body': data,
      'headers': {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
    }
    
    user_cap = res['body']['Items'][0]['capacity']['N']
    print(f"res:{res}")
    print(f"total user capacity = {user_cap}")

    
    try:
        response = s3.get_object(Bucket=bucket, Key=key)
        print("CONTENT TYPE: " + response['ContentType'])
        return response['ContentType']
    except Exception as e:
        print(e)
        print('Error getting object {} from bucket {}. Make sure they exist and your bucket is in the same region as this function.'.format(key, bucket))
        raise e
