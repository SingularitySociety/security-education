import type { Scene } from "@security-education/course";
import { TitleSceneView } from "./TitleSceneView.tsx";
import { PointsSceneView } from "./PointsSceneView.tsx";
import { EmailSceneView } from "./EmailSceneView.tsx";
import { SmsSceneView } from "./SmsSceneView.tsx";
import { UrlSceneView } from "./UrlSceneView.tsx";
import { PasswordsSceneView } from "./PasswordsSceneView.tsx";
import { ConversationSceneView } from "./ConversationSceneView.tsx";
import { CodeSceneView } from "./CodeSceneView.tsx";
import { FlowSceneView } from "./FlowSceneView.tsx";

type SceneViewProps = { scene: Scene; narrationFrames: number; messagesAtOnce?: boolean };

export const SceneView = ({ scene, narrationFrames, messagesAtOnce }: SceneViewProps) => {
  switch (scene.kind) {
    case "title":
      return <TitleSceneView scene={scene} />;
    case "points":
      return <PointsSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "email":
      return <EmailSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "sms":
      return <SmsSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "url":
      return <UrlSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "passwords":
      return <PasswordsSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "conversation":
      return <ConversationSceneView scene={scene} narrationFrames={narrationFrames} messagesAtOnce={messagesAtOnce} />;
    case "code":
      return <CodeSceneView scene={scene} narrationFrames={narrationFrames} />;
    case "flow":
      return <FlowSceneView scene={scene} narrationFrames={narrationFrames} />;
  }
};
