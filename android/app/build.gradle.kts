plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
val siteUrl = (System.getenv("SITE_URL") ?: "").trimEnd('/')
require(siteUrl.startsWith("https://")) { "SITE_URL must start with https://" }

android {
    namespace = "com.toiraqi.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.toiraqi.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
        resValue("string", "site_url", siteUrl)
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
