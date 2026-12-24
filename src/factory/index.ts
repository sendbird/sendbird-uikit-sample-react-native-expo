import {createNativeStackNavigator} from "@react-navigation/native-stack";
import * as ExpoClipboard from "expo-clipboard";
import * as ExpoDocumentPicker from "expo-document-picker";
import * as ExpoFS from "expo-file-system";
import * as ExpoImagePicker from "expo-image-picker";
import * as ExpoMediaLibrary from "expo-media-library";
import * as ExpoNotifications from "expo-notifications";
import * as ExpoAudio from "expo-audio";
import * as ExpoVideo from "expo-video";
import * as ExpoVideoThumbnail from "expo-video-thumbnails";
import * as ExpoImageManipulator from "expo-image-manipulator";

import {Platform, StatusBar} from "react-native";

import {
    SendbirdUIKitContainerProps,
    createExpoClipboardService,
    createExpoFileService,
    createExpoMediaService,
    createExpoNotificationService,
    createExpoPlayerService,
    createExpoRecorderService,
} from "@sendbird/uikit-react-native";
import {Logger, SendbirdChatSDK} from "@sendbird/uikit-utils";

let AppSendbirdSDK: SendbirdChatSDK;
export const GetSendbirdSDK = () => AppSendbirdSDK;
export const SetSendbirdSDK = (sdk: SendbirdChatSDK) => (AppSendbirdSDK = sdk);

export const RootStack = createNativeStackNavigator();
export const platformServices: SendbirdUIKitContainerProps['platformServices'] = {
    clipboard: createExpoClipboardService(ExpoClipboard),
    notification: createExpoNotificationService(ExpoNotifications),
    file: createExpoFileService({
        fsModule: ExpoFS,
        imagePickerModule: ExpoImagePicker,
        mediaLibraryModule: ExpoMediaLibrary,
        documentPickerModule: ExpoDocumentPicker,
    }),
    media: createExpoMediaService({
        avModule: ExpoVideo,
        thumbnailModule: ExpoVideoThumbnail,
        imageManipulator: ExpoImageManipulator,
        fsModule: ExpoFS,
    }),
    player: createExpoPlayerService({
        avModule: ExpoAudio,
    }),
    recorder: createExpoRecorderService({
        avModule: ExpoAudio,
    }),
};
export const GetTranslucent = (state = true) => {
    Platform.OS === "android" && StatusBar.setTranslucent(state);
    return Platform.select({ios: state, android: state});
};

if (__DEV__) {
    const PromiseLogger = Logger.create("debug");
    PromiseLogger.setTitle("[UIKit/promiseUnhandled]");
    const opts =
        require("react-native/Libraries/promiseRejectionTrackingOptions").default;

    // const originHandler = opts.onUnhandled;
    opts.onUnhandled = (_: number, rejection = {code: undefined}) => {
        PromiseLogger.log(rejection, rejection.code ?? "");
        // originHandler(_, rejection);
    };

    require("promise/setimmediate/rejection-tracking").enable(opts);
}
