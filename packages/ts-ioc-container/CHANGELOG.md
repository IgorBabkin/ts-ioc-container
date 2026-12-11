# 79.0.0 (2026-12-11)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    optional(...) injects undefined instead of null
    (6d85948527226cd9e72429f057e40cafffa21526)

  ### ✨ Features

    - **ts-ioc-container:**
    optional(...) injects undefined instead of null
    (6d85948527226cd9e72429f057e40cafffa21526)


# 78.0.0 (2026-12-11)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    rename by to required and make optional an InjectFn
    (a657cbc595e5d1c6f43e355c3053d9478a24dbc2)

  ### ✨ Features

    - **ts-ioc-container:**
    rename by to required and make optional an InjectFn
    (a657cbc595e5d1c6f43e355c3053d9478a24dbc2)


# 77.1.0 (2026-12-11)

  ### ✨ Features

    - **ts-ioc-container:**
    replace allowNull() with an optional(...) helper
    (93f554935f39053662acd9b9c222d2b25ff582f7)
    - **ts-ioc-container:**
    add token.skipThisScope() and allowNull()
    (f520a8f9ccf7a203c7555028d0152d5ecaf48f29)


# 77.0.0 (2026-11-22)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    make auto-resolve a module over an alias
    (27d776fee192e66cbb685178bf1b258da225e450)

  ### ✨ Features

    - **ts-ioc-container:**
    make auto-resolve a module over an alias
    (27d776fee192e66cbb685178bf1b258da225e450)


# 76.1.3 (2026-11-05)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    show the flat bundler config in the README
    (c0683c2faaea29d30f61f65c4e4a7836f2e4142e)
    - **ts-ioc-container:**
    show top-level include and exclude in the bundler config
    (d6ca121d6a6dc6fe15f79d957657ef9fd666bb67)
    - **ts-ioc-container:**
    name bundleClassName in the bundler config examples
    (9098d6c54b456435b6bdf668ebb525ad641a2756)
    - **ts-ioc-container:**
    describe the explicit bundler config in the README
    (bc18379f2f6d2254cab4fcf16744aa676a82068a)
    - **ts-ioc-container:**
    pass --tsconfig in the tic build examples
    (1d173dffa896868a0ffb08db6a72efc9d0195aa8)


# 76.1.2 (2026-11-01)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    describe build-time auto-discovery in the README intro
    (c998cb38f2179b78bb7bb7551ca2d15f3c0f214e)


# 76.1.1 (2026-11-01)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    document installing the architect skill from a shell
    (9c82fffcd90939851ccfe93c7b37d595159e807d)


# 76.1.0 (2026-11-01)

  ### ✨ Features

    - **ts-ioc-container:**
    ship the ts-ioc-container-architect skill for Claude Code
    (6697bb19aed57ed7a09bc36b602a87770663c149)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    describe the package as an AOP platform for building system engines
    (140ce8650d6b5de8b5827c0ab37dece2572beb0c)
    - **ts-ioc-container:**
    add an AOP cookbook and meta-framework positioning
    (862e430c95897958968d13558676706904d05ff5)


# 76.0.2 (2026-10-31)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    document merged bundler configs and the match field
    (802f901cbcc4bab369f12bd8a86b02f8bd371f94)


# 76.0.1 (2026-10-31)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    write bundler paths as an object in the README
    (186493084ec57af4bd8ac39fdefbc214a7ec9620)
    - **ts-ioc-container:**
    write bundler YAML lists as - items
    (211bad35bf4d418d27a1ccdb40ca66a8b8970a9b)
    - **ts-ioc-container:**
    mark the bundler schema line optional in a comment
    (8dcee6586d9fbb873a1ed59cc691a186c3bf9783)
    - **ts-ioc-container:**
    restore the schema comment in the bundler config example
    (3d35fc56eb31568e2a06fb333806e7af948a0d32)
    - **ts-ioc-container:**
    drop the schema comment from the bundler config example
    (de2172f3b9c41bc33dd3ad05cab6d9feb590c90b)
    - **ts-ioc-container:**
    document bundler usage, config and tsconfig aliases
    (18ba17a083cccc55f075b4a73a9f93ff50c25625)
    - **ts-ioc-container:**
    mention the bundler in the README
    (f5f0c621c522e183caf32b083596638e66f9aaba)


# 76.0.0 (2026-10-03)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    tic build reads a config file or stdin, prints to stdout
    (4a77fd957b3d251b969bc2449fdf375763d9f1e9)
    - **@ts-ioc-container/bundler:**
    output argument, config as --json/--yaml content
    (8aec2ada1bd355796f1bb370cd4e6615ae95a254)
    - **@ts-ioc-container/bundler:**
    drop excludeClasses; classes.glob / exclude take lists
    (0a19dfe30c672bf526e00d296f567f761e54373d)
    - **@ts-ioc-container/bundler:**
    rename class name globs to glob / exclude
    (52c61f3a94759a5e4792b5dd7836ac4437472f26)
    - **@ts-ioc-container/bundler:**
    rename the files config section to glob
    (54afd9f853c9c89044fac19769e2cb3d8dcfc086)
    - **@ts-ioc-container/bundler:**
    explicit configs, no tsconfig extension or zero config
    (454abd9ece738a91c84ce03eb9b910af7444faa0)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    tic build reads a config file or stdin, prints to stdout
    (4a77fd957b3d251b969bc2449fdf375763d9f1e9)
    - **@ts-ioc-container/bundler:**
    output argument, config as --json/--yaml content
    (8aec2ada1bd355796f1bb370cd4e6615ae95a254)
    - **@ts-ioc-container/bundler:**
    drop excludeClasses; classes.glob / exclude take lists
    (0a19dfe30c672bf526e00d296f567f761e54373d)
    - **@ts-ioc-container/bundler:**
    rename class name globs to glob / exclude
    (52c61f3a94759a5e4792b5dd7836ac4437472f26)
    - **@ts-ioc-container/bundler:**
    rename the files config section to glob
    (54afd9f853c9c89044fac19769e2cb3d8dcfc086)
    - **@ts-ioc-container/bundler:**
    explicit configs, no tsconfig extension or zero config
    (454abd9ece738a91c84ce03eb9b910af7444faa0)


# 75.0.0 (2026-10-03)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    remove the unused tags config field
    (3a18cfc755c1764c721b2630847bc20adf84c4a7)
    - **@ts-ioc-container/bundler:**
    shape bundle configs like a tsconfig
    (1b6911976528d648cca236e6a125e258dbe2e3f1)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    remove the unused tags config field
    (3a18cfc755c1764c721b2630847bc20adf84c4a7)
    - **@ts-ioc-container/bundler:**
    shape bundle configs like a tsconfig
    (1b6911976528d648cca236e6a125e258dbe2e3f1)


# 74.0.0 (2026-10-02)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    name is the bundle name; class and output follow it
    (3527401018421b86762e269367fe49a2f9f91eb0)
    - **@ts-ioc-container/bundler:**
    zero config from tsconfig.json, @register by default
    (6f0bc9e0737bd733bb07161a2236dc799d1bbcb5)
    - **@ts-ioc-container/bundler:**
    one bundle per *.bundle.json, extending a tsconfig
    (ad9ef945eedab330da6d2154097c1ebb307969c3)
    - **@ts-ioc-container/bundler:**
    rename tsconfig to extends
    (0d77054d8a855a59cc2d78ed2ba0a288b9144e58)
    - **@ts-ioc-container/bundler:**
    rename class name globs to name / excludeName
    (e56cba7c0a380ac0c741dd59922ff51f6ce24503)
    - **@ts-ioc-container/bundler:**
    move paths into the files rule
    (ec0273566c7d62c3d87a42de80d39cbf1ee67ee4)
    - **@ts-ioc-container/bundler:**
    select files before parsing, classes after
    (cf4c3eff889465c3aec40836f156f564168f8293)
    - **@ts-ioc-container/bundler:**
    simplify the bundle config
    (072ade6d1ad2d926677820aad65ce2004d003ee5)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    support YAML configs
    (6d7dd0fe3f43c0fda508812c7af87865401919cd)
    - **@ts-ioc-container/bundler:**
    name is the bundle name; class and output follow it
    (3527401018421b86762e269367fe49a2f9f91eb0)
    - **@ts-ioc-container/bundler:**
    zero config from tsconfig.json, @register by default
    (6f0bc9e0737bd733bb07161a2236dc799d1bbcb5)
    - **@ts-ioc-container/bundler:**
    one bundle per *.bundle.json, extending a tsconfig
    (ad9ef945eedab330da6d2154097c1ebb307969c3)
    - **@ts-ioc-container/bundler:**
    rename tsconfig to extends
    (0d77054d8a855a59cc2d78ed2ba0a288b9144e58)
    - **@ts-ioc-container/bundler:**
    rename class name globs to name / excludeName
    (e56cba7c0a380ac0c741dd59922ff51f6ce24503)
    - **@ts-ioc-container/bundler:**
    move paths into the files rule
    (ec0273566c7d62c3d87a42de80d39cbf1ee67ee4)
    - **@ts-ioc-container/bundler:**
    select files before parsing, classes after
    (cf4c3eff889465c3aec40836f156f564168f8293)
    - **@ts-ioc-container/bundler:**
    simplify the bundle config
    (072ade6d1ad2d926677820aad65ce2004d003ee5)


# 73.1.0 (2026-10-02)

  ### ✨ Features

    - **ts-ioc-container:**
    add invoke hook and when() combinator
    (4e216c967d04040035f4b90525f9908e93d18733)


# 73.0.0 (2026-10-02)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    add byArgs InjectFn and rename findOrFail to findArgOrFail
    (d3505bfc562264df567e0bdad01bcd2fccb6046c)

  ### ✨ Features

    - **ts-ioc-container:**
    add byArgs InjectFn and rename findOrFail to findArgOrFail
    (d3505bfc562264df567e0bdad01bcd2fccb6046c)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    note specs should stay short
    (034f05655792f2b5887651cd2652a5676b986b75)


# 72.3.2 (2026-09-27)

  ### 📝 Other Changes

    - **@ts-ioc-container/bundler:**
    link ts-ioc-container by npm URL so it works on npm
    (c7e219b0f7aac5be8a5684ddf5b3096cd75c581a)


# 72.3.1 (2026-09-27)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    add environment-based registration recipe
    (5c110f5e1e1a2c7f0ed467ce73b2e71706611e6b)


# 72.3.0 (2026-09-27)

  ### ✨ Features

    - **ts-ioc-container:**
    let tokens declare variantOf / primaryVariantOf / fallbackOf
    (8dfcb5fdf2d85a7340c79b2435cdeafa549cf59f)
    - **ts-ioc-container:**
    make the fallback a required feature token constructor argument
    (7b2c4a5d2caeea7a0d968e142cdcdd7b7400e6e3)
    - **ts-ioc-container:**
    add multi-variant and toggle feature tokens with mandatory fallback
    (918c68733eb0381c850b6169e56695fa718766ce)


# 72.2.0 (2026-09-26)

  ### ✨ Features

    - **ts-ioc-container:**
    add stable error codes and actionable messages
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)

  ### 🐞 Bug Fixes

    - **ts-ioc-container:**
    ship JSDoc, declaration maps and source in the package
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    add AGENTS.md guide for AI coding agents
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)
    - **ts-ioc-container:**
    document the public API with JSDoc and examples
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)


# 72.1.0 (2026-09-19)

  ### ✨ Features

    - **ts-ioc-container:**
    add createCompose{Class,Method,Parameter}Decorator (#176)
    (e5ffbbd0a6559abac1dda1880c0c724c4c577693)


# 72.0.0 (2026-09-18)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    inject takes one InjectFn; scope moves into options (#175)
    (14d5bbdf8a4ed2d75a732b179a5071eaaf44730f)

  ### ✨ Features

    - **ts-ioc-container:**
    inject takes one InjectFn; scope moves into options (#175)
    (14d5bbdf8a4ed2d75a732b179a5071eaaf44730f)


# 71.0.0 (2026-09-18)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    pass full args array to singleton cache keys (#173)
    (757fe3c1d620483fda7e520612f4dfe9e247ffc3)

  ### ✨ Features

    - **ts-ioc-container:**
    pass full args array to singleton cache keys (#173)
    (757fe3c1d620483fda7e520612f4dfe9e247ffc3)


# 70.1.0 (2026-09-18)

  ### ✨ Features

    - **ts-ioc-container:**
    include tag methods in token detection (#169)
    (54572ef2d056b23d6beca1bfc279d6d32b303410)


# 70.0.0 (2026-09-18)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    replace InjectionToken.getKey() with Serializable tokens (#167)
    (3585b4d7c80ab67de2626225cff07d466cd90990)

  ### ✨ Features

    - **ts-ioc-container:**
    replace InjectionToken.getKey() with Serializable tokens (#167)
    (3585b4d7c80ab67de2626225cff07d466cd90990)


# 69.2.0 (2026-09-18)

  ### ✨ Features

    - **ts-ioc-container:**
    add InjectionToken.getKey() (#166)
    (12ade8c2c7ccfc35ea7b564c7956fbea6f65c185)


# 69.1.0 (2026-09-18)

  ### ✨ Features

    - **ts-ioc-container:**
    export isInjectionToken and forwardArgs (#165)
    (ce92cf32c0ff320750f54d4c111da3e0c26fc574)


# 69.0.0 (2026-09-18)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    forward runtime args through tokens; stop resolving token args (#164)
    (0510b2a4c63f9e3cb0d91c74ac10ae48709a56e0)

  ### ✨ Features

    - **ts-ioc-container:**
    forward runtime args through tokens; stop resolving token args (#164)
    (0510b2a4c63f9e3cb0d91c74ac10ae48709a56e0)


# 68.1.0 (2026-09-18)

  ### ✨ Features

    - **ts-ioc-container:**
    add findOrFail argument picker and ArgumentNotFoundError (#163)
    (14d197c647309e4d04e002a1ecb216599703e268)


# 68.0.0 (2026-09-12)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    collect hooks as actions and let the caller run them (#161)
    (078b5a4d7ee4ecde3c0ac7d5d68c919a5691b567)

  ### ✨ Features

    - **ts-ioc-container:**
    collect hooks as actions and let the caller run them (#161)
    (078b5a4d7ee4ecde3c0ac7d5d68c919a5691b567)


# 67.0.0 (2026-09-12)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    one hook per member, combined by sequential/parallel (#159)
    (e700005ac20730f402556c99fa0358317704c8cf)

  ### ✨ Features

    - **ts-ioc-container:**
    one hook per member, combined by sequential/parallel (#159)
    (e700005ac20730f402556c99fa0358317704c8cf)


# 66.0.0 (2026-09-12)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    require methodStrategy on async hook strategies (#157)
    (f87df9ae4d23f23c619e3d76dc1edea3dc1dac0a)

  ### ✨ Features

    - **ts-ioc-container:**
    require methodStrategy on async hook strategies (#157)
    (f87df9ae4d23f23c619e3d76dc1edea3dc1dac0a)


# 65.0.0 (2026-09-11)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    add TypedEvent and replace container hook methods with scope events (#151)
    (a8ab2fdf5a14dc0e503df78b3a20ab195a69b4eb)

  ### ✨ Features

    - **ts-ioc-container:**
    add TypedEvent and replace container hook methods with scope events (#151)
    (a8ab2fdf5a14dc0e503df78b3a20ab195a69b4eb)


# 64.0.0 (2026-09-11)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    run lifecycle hooks through caller-chosen execution strategies (#150)
    (5c0da0d254e879a6048286d4ffeeca69ccf3c5fc)

  ### ✨ Features

    - **ts-ioc-container:**
    run lifecycle hooks through caller-chosen execution strategies (#150)
    (5c0da0d254e879a6048286d4ffeeca69ccf3c5fc)


# 63.0.0 (2026-09-08)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    drop onceResolved/onceResolvedAsync in favor of oncePerInstance (#149)
    (98927ac5b5783bba080daba1a1648c5532717229)

  ### ✨ Features

    - **ts-ioc-container:**
    drop onceResolved/onceResolvedAsync in favor of oncePerInstance (#149)
    (98927ac5b5783bba080daba1a1648c5532717229)


# 62.0.0 (2026-09-08)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    run sync and async hooks through one path (#148)
    (205606314151cea52b5458b499a51993f9649cd8)

  ### ✨ Features

    - **ts-ioc-container:**
    run sync and async hooks through one path (#148)
    (205606314151cea52b5458b499a51993f9649cd8)


# 61.0.0 (2026-09-08)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    split lifecycle hooks by the domain that raises them (#147)
    (93eed873b5d5f659572c9f85dbdd501477d6e352)

  ### ✨ Features

    - **ts-ioc-container:**
    split lifecycle hooks by the domain that raises them (#147)
    (93eed873b5d5f659572c9f85dbdd501477d6e352)


# 60.3.0 (2026-09-07)

  ### ✨ Features

    - **ts-ioc-container:**
    add @onResolved and @onResolvedAsync hooks (#145)
    (6e1bb9b48649761ed076bd99ad85e9d6e84df294)


# 60.2.0 (2026-09-07)

  ### ✨ Features

    - **ts-ioc-container:**
    add the onProviderRegistered container hook (#144)
    (8beb3b5a87780d1e7d7ebb7012f98091162c30b0)


# 60.1.0 (2026-09-07)

  ### ✨ Features

    - **ts-ioc-container:**
    unwrap proxies inside the library, not in consumer code (#143)
    (2462a1700a0f3513bef778ec55605710029ad788)


# 60.0.0 (2026-09-07)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    shorten hook API and add the onResolve provider pipe (#142)
    (b515e43170260dc0cbcae871fd50d9fc2570c696)

  ### ✨ Features

    - **ts-ioc-container:**
    shorten hook API and add the onResolve provider pipe (#142)
    (b515e43170260dc0cbcae871fd50d9fc2570c696)


# 59.0.0 (2026-09-07)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    replace proxy helpers with a ProxyRegistry singleton (#141)
    (ba3faf32946775db3ce590ace00ba06380306ade)

  ### ✨ Features

    - **ts-ioc-container:**
    replace proxy helpers with a ProxyRegistry singleton (#141)
    (ba3faf32946775db3ce590ace00ba06380306ade)


# 58.0.0 (2026-09-07)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    stop exposing isProxy/getProxyTarget, expose unwrapProxyTarget only (#140)
    (cb12f4a2cd99e9d00f9ced175e538e619a250486)

  ### ✨ Features

    - **ts-ioc-container:**
    stop exposing isProxy/getProxyTarget, expose unwrapProxyTarget only (#140)
    (cb12f4a2cd99e9d00f9ced175e538e619a250486)


# 57.4.0 (2026-09-07)

  ### ✨ Features

    - **ts-ioc-container:**
    add createProxy helper with recursive target unwrapping (#139)
    (f700defd4aa3966a51a18bb7be17e6640e16fbe0)


# 57.3.0 (2026-09-06)

  ### ✨ Features

    - **ts-ioc-container:**
    strip stray encoding artifacts from .gitignore (#137)
    (444a165bbaa83982a66795b0b82ca0c09680710f)


# 57.2.0 (2026-09-06)

  ### ✨ Features

    - **ts-ioc-container:**
    export registration pipe helpers and mapper types
    (04ca5d1f2023c7332e9cae0b47c36f46a17d2044)


# 57.1.0 (2026-09-05)

  ### ✨ Features

    - **ts-ioc-container:**
    add autoResolve provider pipe and AutoResolveModule (#136)
    (5708c63d5616c10882f6ffe5993563cb8e5f00a1)


# 57.0.0 (2026-09-05)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    rename args(index) to arg(index), add args for full runtime args array (#135)
    (7b70c750adc5c17163828beb1533cfcf98f32c21)

  ### ✨ Features

    - **ts-ioc-container:**
    rename args(index) to arg(index), add args for full runtime args array (#135)
    (7b70c750adc5c17163828beb1533cfcf98f32c21)


# 56.4.0 (2026-09-05)

  ### ✨ Features

    - **ts-ioc-container:**
    support mapper pipes in @inject and injectProp (#134)
    (6885494f92e39483d15035c6a58ce9015f941df1)


# 56.3.0 (2026-09-05)

  ### ✨ Features

    - **ts-ioc-container:**
    support mapper pipes in @inject and injectProp (#133)
    (eb125d97873428e4c49a6b78b4d24b241e430110)


# 56.2.0 (2026-09-05)

  ### ✨ Features

    - **ts-ioc-container:**
    tidy Container internals and drop duplicate Instance type (#129)
    (637fda1fa0915a8f7a0ddf28562cb0898066838e)


# 56.1.1 (2026-09-04)

  ### 🐞 Bug Fixes

    - **ts-ioc-container:**
    restore build output in published tarballs (#126)
    (c90ad1e4096e097d388a4afc1b4d4a918f8cbaa9)


# 56.1.0 (2026-08-22)

  ### ✨ Features

    - **ts-ioc-container:**
    let @register bind directly from an InjectionToken (#124)
    (0e7490cc0d2957536778fcdf274c135ae9a346ab)






















































