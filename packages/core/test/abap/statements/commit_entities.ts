import {statementType, statementVersionFail, statementVersionOk} from "../_utils";
import * as Statements from "../../../src/abap/2_statements/statements";
import {Version} from "../../../src/version";

const tests = [
  `COMMIT ENTITIES
  RESPONSE OF zi_foobar
  FAILED     DATA(failed_commit)
  REPORTED   DATA(reported_commit).`,

  `COMMIT ENTITIES IN SIMULATION MODE.`,

  `COMMIT ENTITIES.`,

  `COMMIT ENTITIES
  RESPONSE OF /foo/bar
  FAILED DATA(failed)
  REPORTED DATA(reported).`,

  `COMMIT ENTITIES RESPONSES FAILED DATA(commit_failed) REPORTED DATA(commit_reported).`,
  `COMMIT ENTITIES RESPONSES FAILED DATA(commit_failed).`,
  `COMMIT ENTITIES RESPONSES REPORTED DATA(commit_reported).`,
  `COMMIT ENTITIES RESPONSES REPORTED DATA(commit_reported) FAILED DATA(commit_failed).`,

  `COMMIT ENTITIES RESPONSE OF zfoo
    REPORTED DATA(reported_late)
    FAILED DATA(failed_late).`,

  `COMMIT ENTITIES BEGIN.`,
  `COMMIT ENTITIES BEGIN RESPONSE OF zi_root FAILED DATA(failed) REPORTED DATA(reported).`,
  `COMMIT ENTITIES BEGIN RESPONSE OF /foo/bar REPORTED DATA(reported) FAILED DATA(failed).`,
  `COMMIT ENTITIES BEGIN RESPONSES FAILED DATA(failed) REPORTED DATA(reported).`,
  `COMMIT ENTITIES END.`,
];

statementType(tests, "COMMIT ENTITIES", Statements.CommitEntities);

statementVersionOk([
  {abap: "COMMIT ENTITIES.", rel: Version.OpenABAP},
  {abap: "COMMIT ENTITIES BEGIN.", rel: Version.OpenABAP},
  {abap: "COMMIT ENTITIES END.", rel: Version.OpenABAP},
], "COMMIT ENTITIES", Statements.CommitEntities);

statementVersionFail([
  {abap: "COMMIT ENTITIES BEGIN.", rel: Version.v753},
  {abap: "COMMIT ENTITIES END.", rel: Version.v753},
], "COMMIT ENTITIES");
