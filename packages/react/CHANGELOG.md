# 4.11.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    79.0.0


# 4.10.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    78.0.0


# 4.9.0 (2026-12-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    77.1.0


# 4.8.0 (2026-11-22)

  ### ✨ Features

    - **@ts-ioc-container/react:**
    add withScope higher-order component
    (14c07d919a5b84825fe9aa6a8dfb16f01227ed5c)


# 4.7.0 (2026-11-22)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    77.0.0


# 4.6.0 (2026-11-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.3


# 4.5.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.2


# 4.4.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.1


# 4.3.0 (2026-11-01)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.1.0


# 4.2.0 (2026-10-31)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.0.2


# 4.1.0 (2026-10-31)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    76.0.1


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


# 1.1.0 (2026-10-02)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    73.1.0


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


# 0.40.0 (2026-09-27)

  ### 📝 Other Changes

    - **@ts-ioc-container/bundler:**
    link ts-ioc-container by npm URL so it works on npm
    (c7e219b0f7aac5be8a5684ddf5b3096cd75c581a)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.3.2


# 0.39.0 (2026-09-27)

  ### 📝 Other Changes

    - **ts-ioc-container:**
    add environment-based registration recipe
    (5c110f5e1e1a2c7f0ed467ce73b2e71706611e6b)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.3.1


# 0.38.0 (2026-09-27)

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

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.3.0


# 0.37.0 (2026-09-26)

  ### ✨ Features

    - **@ts-ioc-container/react:**
    add error code to OutOfScopeError and ship source
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)

  ### 📝 Other Changes

    - **@ts-ioc-container/react:**
    add AGENTS.md guide for AI coding agents
    (ab367a0cd6463e16c1686d9fe28b2020376e78a4)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.2.0


# 0.36.0 (2026-09-19)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.1.0


# 0.35.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    72.0.0


# 0.34.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    71.0.0


# 0.33.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    70.1.0


# 0.32.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    70.0.0


# 0.31.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    69.2.0


# 0.30.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    69.1.0


# 0.29.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    69.0.0


# 0.28.0 (2026-09-18)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    68.1.0


# 0.27.0 (2026-09-12)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    68.0.0


# 0.26.0 (2026-09-12)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    67.0.0


# 0.25.0 (2026-09-12)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    66.0.0


# 0.24.0 (2026-09-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    65.0.0


# 0.23.0 (2026-09-11)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    64.0.0


# 0.22.0 (2026-09-08)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    63.0.0


# 0.21.0 (2026-09-08)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    62.0.0


# 0.20.0 (2026-09-08)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    61.0.0


# 0.19.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    60.3.0


# 0.18.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    60.2.0


# 0.17.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    60.1.0


# 0.16.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    60.0.0


# 0.15.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    59.0.0


# 0.14.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    58.0.0


# 0.13.0 (2026-09-07)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    57.4.0


# 0.12.0 (2026-09-06)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    57.3.0


# 0.11.0 (2026-09-06)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    57.2.0


# 0.10.0 (2026-09-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    57.1.0


# 0.9.0 (2026-09-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    57.0.0


# 0.8.0 (2026-09-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    56.4.0


# 0.7.0 (2026-09-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    56.3.0


# 0.6.0 (2026-09-05)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    56.2.0


# 0.5.1 (2026-09-05)

  ### 🐞 Bug Fixes

    - **@ts-ioc-container/react:**
    drop hard dependency on ts-ioc-container (#128)
    (7cd02c4d91fceca15ef498a5d2372bf52a6f5bc1)


# 0.5.0 (2026-09-04)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    56.1.1


# 0.4.0 (2026-08-23)

  ### ✨ Features

    - **@ts-ioc-container/react:**
    add useScope hook (#107)
    (4e55e2ea489141bae9f4f64ab952b3131ca3898a)
    - **@ts-ioc-container/react:**
    add React adapter package (#106)
    (51f46c324437fc4416e99c80b6d61735ecef162a)


# 0.3.0 (2026-08-22)

  ### 📦 Dependencies

    - 📦 update
    ts-ioc-container
    to
    56.1.0


# 0.2.0 (2026-08-15)

  ### ✨ Features

    - **@ts-ioc-container/react:**
    add useScope hook (#107)
    (4e55e2ea489141bae9f4f64ab952b3131ca3898a)
    - **@ts-ioc-container/react:**
    add React adapter package (#106)
    (51f46c324437fc4416e99c80b6d61735ecef162a)


# 0.1.0 (2026-08-15)

  ### ✨ Features

    - **@ts-ioc-container/react:**
    add useScope hook (#107)
    (4e55e2ea489141bae9f4f64ab952b3131ca3898a)
    - **@ts-ioc-container/react:**
    add React adapter package (#106)
    (51f46c324437fc4416e99c80b6d61735ecef162a)



























































