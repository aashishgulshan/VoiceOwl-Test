import { mockDownload } from "../utils/downloader";
import { Transcription } from "../models/Transcription.model";

export class AzureService {
  async transcribe(audioUrl: string) {
    await mockDownload(audioUrl);

    const mode = process.env.AZURE_MODE || "mock";

    if (mode === "mock") {
      return this.mockTranscription(audioUrl);
    }

    return this.azureTranscription(audioUrl);
  }

  // mock transciptions
 
  private async mockTranscription(audioUrl: string) {
    const record = await Transcription.create({
      audioUrl,
      transcription: "azure transcribed text",
      source: "azure"
    });

    return record;
  }

  
  // Azure aintegration

  private async azureTranscription(audioUrl: string) {
    const speechSDK = require("microsoft-cognitiveservices-speech-sdk");
    const key = process.env.AZURE_SPEECH_KEY;
    const region = process.env.AZURE_REGION;

    if (!key || !region) {
      throw new Error("Azure Speech credentials missing");
    }

    const speechConfig = speechSDK.SpeechConfig.fromSubscription(key, region);
    speechConfig.speechRecognitionLanguage = "en-US";

    const audioStream = speechSDK.AudioInputStream.createPushStream();
    const audioConfig = speechSDK.AudioConfig.fromStreamInput(audioStream);

    const recognizer = new speechSDK.SpeechRecognizer(
      speechConfig,
      audioConfig
    );

    return new Promise((resolve, reject) => {
      recognizer.recognizeOnceAsync(async (result: any) => {
        if (
          result.reason === speechSDK.ResultReason.RecognizedSpeech &&
          result.text
        ) {
          const record = await Transcription.create({
            audioUrl,
            transcription: result.text,
            source: "azure"
          });

          resolve(record);
        } else {
          reject(new Error("Azure Speech-to-Text failed"));
        }
      });
    });
  }
}

export const azureService = new AzureService();
