import { Construct } from 'constructs';
import * as cdk from 'aws-cdk-lib';
import * as events from 'aws-cdk-lib/aws-events';
import * as targets from 'aws-cdk-lib/aws-events-targets';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambda from 'aws-cdk-lib/aws-lambda';

export interface EventsProps {
  sourceBucket: s3.IBucket;
  destBucket: s3.IBucket;
  labCheckerFn: lambda.IFunction;
  projectTag?: string;
}

export class EventBridgeRules extends Construct {
  readonly videoUploadRule: events.Rule;

  constructor(scope: Construct, id: string, props: EventsProps) {
    super(scope, id);
    const tag = props.projectTag ?? 'videotranscode';

    this.videoUploadRule = new events.Rule(this, 'VideoUploadRule', {
      description: 'Trigger processor Lambda when a new .mp4 object is uploaded to the source bucket',
      eventPattern: {
        source: ['aws.s3'],
        detailType: ['Object Created'],
        detail: {
          bucket: { name: [props.sourceBucket.bucketName] },
          object: { key: [{ suffix: '.mp4' }] },
        },
      },
    });

    this.videoUploadRule.addTarget(new targets.LambdaFunction(props.labCheckerFn, { }));

  }
}