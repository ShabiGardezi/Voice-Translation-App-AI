declare global {
    interface Window {
        SpeechRecognition : typeof SpeechRecognition;
        webkitSpeechRecognition: typeof SpeechRecognition;
    }
}

interface SpeechRecognition extends EventTarget {
    continous: boolean;
    interimResults: boolean;
    lang: string;
    start(): void;
    stop(): void;
    onresult : ((event: SpeechRecognitionEvent) => void | null);
    onerror : ((event: SpeechRecognitionErrorEvent) => void | null);
    onEnd : (() => void | null);
}

interface SpeechRecognitionEvent extends Event {
resultIndex: number;
results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
    length : number;
    [index: number] : SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
        [index: number] : SpeechRecognitionAlternative;
        isFinal: boolean;
}

interface SpeechRecognitionAlternative extends Event {
    error : string;
    confidence : number;
}

interface SpeechRecognitionErrorEvent extends Event {
    error : string;
    message: string;
}

declare var SpeechRecognition: {
    prototype: SpeechRecognition;
    new () : SpeechRecognition
}

declare var webkitSpeechRecognition: {
    prototype: SpeechRecognition;
    new () : SpeechRecognition
}