# 9.4.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    79.0.0


# 9.3.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    78.0.0


# 9.2.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    77.1.0


# 9.1.0 (2026-11-22)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    77.0.0


# 9.0.0 (2026-11-05)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    make the config flat with match-prefixed fields
    (139e5a971ce59e6905605490e1c849fe5a479254)
    - **@ts-ioc-container/bundler:**
    move include and exclude to the top of the config
    (ece69c3bd380060ad7ebd39b166303c5d8d8385c)
    - **@ts-ioc-container/bundler:**
    take the whole class name in bundleClassName
    (0cd698d77c7a185a1042185ec25d0c65bd14c183)
    - **@ts-ioc-container/bundler:**
    require every config field and add extends
    (1b7944ec1395708c1d72b735b78d42cdf40144b5)
    - **@ts-ioc-container/bundler:**
    take the tsconfig from a required --tsconfig option
    (8e6f182b26af93d277cd481800252c384edb9997)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    make the config flat with match-prefixed fields
    (139e5a971ce59e6905605490e1c849fe5a479254)
    - **@ts-ioc-container/bundler:**
    move include and exclude to the top of the config
    (ece69c3bd380060ad7ebd39b166303c5d8d8385c)
    - **@ts-ioc-container/bundler:**
    take the whole class name in bundleClassName
    (0cd698d77c7a185a1042185ec25d0c65bd14c183)
    - **@ts-ioc-container/bundler:**
    require every config field and add extends
    (1b7944ec1395708c1d72b735b78d42cdf40144b5)
    - **@ts-ioc-container/bundler:**
    take the tsconfig from a required --tsconfig option
    (8e6f182b26af93d277cd481800252c384edb9997)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.3


# 8.5.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.2


# 8.4.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.1


# 8.3.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.0


# 8.2.0 (2026-11-01)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    report the start and a summary of a build
    (6c1aba96d4e88ecbfbc9723cd5f0eae705b504a4)


# 8.1.0 (2026-11-01)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    separate the class name from its file with a colon
    (ea8cf0965cd0387db68449be833c7d0507cb8c12)
    - **@ts-ioc-container/bundler:**
    put the class name first in the bundled-class log
    (c698ed7bbb6e2ee8ff1ca1e01a8535fb84932a46)
    - **@ts-ioc-container/bundler:**
    log each bundled class with its file
    (ec1994b28a484e146b909c35a94a8eae914654b3)


# 8.0.0 (2026-11-01)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    list bundled files, resolve configs in the controller
    (f27cab9b9d3e8def560a2b32becc896271c7722f)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    list bundled files, resolve configs in the controller
    (f27cab9b9d3e8def560a2b32becc896271c7722f)


# 7.0.0 (2026-10-31)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    merge configs in one build, rename className to match
    (4cd818acf8ffada4ed98149e6adff734dfe4d7f7)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    merge configs in one build, rename className to match
    (4cd818acf8ffada4ed98149e6adff734dfe4d7f7)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.0.2


# 6.0.0 (2026-10-31)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    paths takes only { include, exclude }
    (aad45e6bb7834f7c22b137b4c1542f35c7a65df5)
    - **@ts-ioc-container/bundler:**
    rename glob to paths, register classes inline
    (45e87b494c2740d784a2cdd839bb4bff04b6bf69)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    paths takes only { include, exclude }
    (aad45e6bb7834f7c22b137b4c1542f35c7a65df5)
    - **@ts-ioc-container/bundler:**
    rename glob to paths, register classes inline
    (45e87b494c2740d784a2cdd839bb4bff04b6bf69)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.0.1


# 5.1.0 (2026-10-03)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    resolve tsconfig paths aliases in glob.exclude
    (38366ea4b9a9ea65a52b3a3f5f5f5e1932f8cfa2)


# 5.0.0 (2026-10-03)

  ### 💥 BREAKING CHANGES

    - **@ts-ioc-container/bundler:**
    glob and className share { glob, exclude }
    (e962be8670e4085614347956442e30cbcfe4e24e)
    - **@ts-ioc-container/bundler:**
    drop glob.include
    (35f8277ef59706bd79d9049efdda99d41a4665e1)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    glob and className share { glob, exclude }
    (e962be8670e4085614347956442e30cbcfe4e24e)
    - **@ts-ioc-container/bundler:**
    drop glob.include
    (35f8277ef59706bd79d9049efdda99d41a4665e1)
    - **@ts-ioc-container/bundler:**
    glob, include and exclude take a string or string[]
    (dac0d4423f006f95b6ee4ad900b8a488978dbb6e)


# 4.0.0 (2026-10-03)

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

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.0.0


# 3.1.0 (2026-10-03)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    support baseUrl in bundle configs
    (3f7baca54da8560dbe5155aed3ae8cbfc69d29a6)


# 3.0.0 (2026-10-03)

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

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    75.0.0


# 2.1.0 (2026-10-02)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    build the tic CLI on ts-ioc-container
    (341496294c68b82eee30213d581e0692df8038ef)


# 2.0.0 (2026-10-02)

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

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    74.0.0


# 1.5.0 (2026-10-02)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    support bundle config tags
    (fe595213d65201506047949c9136aaf4f57d0f07)


# 1.4.0 (2026-10-02)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    73.1.0


# 1.3.0 (2026-10-02)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    scope-aware token warnings and alias excludes
    (2bb9a8394683f3161778fa4a6ed20feae74a24c4)


# 1.2.0 (2026-10-02)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    exclude classes by name in select
    (eb57f8e3a6575858a6b8e758b7d3834be56c1b4c)


# 1.1.0 (2026-10-02)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    add additionalExclude and warn when exclude drops defaults
    (b4f43d7cd2d2b54be370538176958c1e81853b73)


# 1.0.0 (2026-10-02)

  ### 💥 BREAKING CHANGES

    - **ts-ioc-container:**
    add byArgs InjectFn and rename findOrFail to findArgOrFail
    (d3505bfc562264df567e0bdad01bcd2fccb6046c)

  ### ✨ Features

    - **ts-ioc-container:**
    add byArgs InjectFn and rename findOrFail to findArgOrFail
    (d3505bfc562264df567e0bdad01bcd2fccb6046c)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    73.0.0


# 0.2.0 (2026-09-27)

  ### 📝 Other Changes

    - **@ts-ioc-container/bundler:**
    link ts-ioc-container by npm URL so it works on npm
    (c7e219b0f7aac5be8a5684ddf5b3096cd75c581a)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.3.2


# 0.1.0 (2026-09-27)

  ### ✨ Features

    - **@ts-ioc-container/bundler:**
    filter classes right after parsing with an ExportPredicate
    (2056a2067132efd47b074c73e6d85814030a86d7)
    - **@ts-ioc-container/bundler:**
    rename the package from @ts-ioc-container/compiler
    (668170edadd15384cf1661be3efe198e6aabf51e)
    - **ts-ioc-container:**
    let tokens declare variantOf / primaryVariantOf / fallbackOf
    (8dfcb5fdf2d85a7340c79b2435cdeafa549cf59f)
    - **ts-ioc-container:**
    make the fallback a required feature token constructor argument
    (7b2c4a5d2caeea7a0d968e142cdcdd7b7400e6e3)
    - **ts-ioc-container:**
    add multi-variant and toggle feature tokens with mandatory fallback
    (918c68733eb0381c850b6169e56695fa718766ce)

  ### 🐞 Bug Fixes

    - **@ts-ioc-container/bundler:**
    ship only build output, not lib sources
    (0bc72bf6815f7694b6dfcccffbf8834f2e2e430b)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    add environment-based registration recipe
    (5c110f5e1e1a2c7f0ed467ce73b2e71706611e6b)






























