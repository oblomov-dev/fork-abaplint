import {IStatement} from "./_statement";
import {alt, opt, optPrio, per, seq, ver, AlsoIn, verNotLang} from "../combi";
import {NamespaceSimpleName, Target} from "../expressions";
import {IStatementRunnable} from "../statement_runnable";
import {Release, LanguageVersion} from "../../../version";

export class CommitEntities implements IStatement {

  public getMatcher(): IStatementRunnable {

    const failed = seq("FAILED", Target);
    const reported = seq("REPORTED", Target);

    const responses = seq("RESPONSES", per(failed, reported));

    const responseOf = seq("RESPONSE OF", NamespaceSimpleName, per(failed, reported));

    const short = seq(optPrio("IN SIMULATION MODE"),
                      opt(responses),
                      opt(responseOf));

    // the long form, COMMIT ENTITIES BEGIN ... CONVERT KEY ... COMMIT ENTITIES END
    const begin = seq("BEGIN", opt(responses), opt(responseOf));

    const s = seq("COMMIT ENTITIES", alt(begin, "END", short));

    return verNotLang(LanguageVersion.KeyUser, ver(Release.v754, s, {also: AlsoIn.OpenABAP}));
  }

}
