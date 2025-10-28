import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { Storage } from './constructs/storage';
import { LabCheckerFn } from './constructs/function';
import { EventBridgeRules } from './constructs/rules';

export class VideoTranscoderStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const storage = new Storage(this, 'Storage', { projectTag: 'videotranscode' });

    const labcheckerFn = new LabCheckerFn(this, 'LabCheckerFn', {
      sourceBucket: storage.sourceBucket,
      destBucket:   storage.destBucket,
      projectTag:   'videopipeline'
    });

    new EventBridgeRules(this, 'VideoUploadRule', {
      sourceBucket: storage.sourceBucket,
      destBucket:   storage.destBucket,
      labCheckerFn:  labcheckerFn.labCheckerFn,
      projectTag:   'videopipeline'
    });

  }
}
