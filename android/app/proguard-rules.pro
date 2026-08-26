-keep,allowobfuscation @interface com.facebook.proguard.annotations.DoNotStrip
-keep,allowobfuscation @interface com.facebook.proguard.annotations.KeepGettersAndSetters
-keep,allowobfuscation @interface com.facebook.common.internal.DoNotStrip

-keep @com.facebook.proguard.annotations.DoNotStrip class *
-keep @com.facebook.common.internal.DoNotStrip class *
-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
    @com.facebook.common.internal.DoNotStrip *;
    @com.facebook.proguard.annotations.KeepGettersAndSetters *;
}

-keepclassmembers @com.facebook.proguard.annotations.KeepGettersAndSetters class * {
  void set*(***);
  *** get*();
}

-keep class * extends com.facebook.react.bridge.JavaScriptModule { *; }
-keep class * extends com.facebook.react.bridge.NativeModule { *; }
-keepclassmembers,includedescriptorclasses class * { native <methods>; }
-keepclassmembers class *  { @com.facebook.react.uimanager.annotations.ReactProp <methods>; }
-keepclassmembers class *  { @com.facebook.react.uimanager.annotations.ReactPropGroup <methods>; }

-dontwarn com.facebook.react.**

-keep,includedescriptorclasses class com.facebook.react.bridge.** { *; }

-keep class com.facebook.react.turbomodule.** { *; }

-keep class com.facebook.react.fabric.** { *; }

-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }

-keep class org.webkit.** { *; }

-keep class com.swmansion.gesturehandler.** { *; }
-keep class com.swmansion.reanimated.** { *; }
-keep class com.th3rdwave.safeareacontext.** { *; }
-keep class com.autotrim.** { *; }
-keep class com.facebook.yoga.** { *; }
-keep class com.facebook.react.common.** { *; }

-keep class com.facebook.hermes.reactexecutor.** { *; }

-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
    @com.facebook.proguard.annotations.KeepGettersAndSetters *;
}

-keep class com.facebook.react.devsupport.** { *; }
-keep class com.facebook.flipper.** { *; }
-keepclassmembers class com.facebook.flipper.** { *; }

-keep class com.notifee.** { *; }
-keep class com.receiptnotif.** { *; }
-keep class com.oblador.** { *; }
-keep class com.rnfs.** { *; }
-keep class cl.json.** { *; }
-keep class com.masterat.** { *; }
-keep class com.mastertil.** { *; }
-keep class com.google.android.material.** { *; }
-keep class com.op.engineering.** { *; }
