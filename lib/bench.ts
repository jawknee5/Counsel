import type { Beat, Choice, RunConfig } from "./types";

/**
 * Lawyer-mode text is written for a jury trial. When the player picks a bench
 * trial, these phrases are swapped so the scenes, choices and outcomes speak
 * about the judge instead. Each entry is an exact piece of authored text.
 */
const SWAPS: [string, string][] = [
  [
    "the jury sends a note. They ask whether they may consider the breath test if they find the stop was unlawful. The judge calls both counsel to the bench, holds the note by one corner, and asks how each side wants the jury answered.",
    "the judge raises the question whether the court may consider the breath test if it finds the stop was unlawful. The judge calls both counsel to the bench and asks how each side wants the question answered.",
  ],
  [
    "The jury sends out a note at 4:55 p.m.: 'Can we convict if we think money was taken but we are not sure who took it?' The judge reads it aloud, then asks counsel to approach.",
    "The judge raises the question at 4:55 p.m.: can the court convict if it thinks money was taken but is not sure who took it? The judge asks counsel to approach.",
  ],
  [
    "The judge re-reads the instruction on identity and reasonable doubt and tells the jury it must find Devin took the money, not merely that money is missing. The jury asks to see the count sheets again.",
    "The judge re-reads the instruction on identity and reasonable doubt and says the court must find Devin took the money, not merely that money is missing. The judge asks to see the count sheets again.",
  ],
  [
    "The judge denies the motion and answers with a bare instruction to follow the law. Two jurors look frustrated. The note comes back asking whether Pruitt's count sheets are evidence or just records.",
    "The judge denies the motion and answers with a bare instruction to follow the law. The judge looks frustrated and asks whether Pruitt's count sheets are evidence or just records.",
  ],
  [
    "The judge denies the motion and sends back a clipped instruction to follow the law as given. Two jurors look irritated when they return. The foreman asks for the exhibits again and the room settles into a long silence.",
    "The judge denies the motion and gives a clipped instruction to follow the law as given. The judge looks irritated and asks for the exhibits again. The room settles into a long silence.",
  ],
  [
    "Ferris insists he watched continuously. You play the bodycam showing him at his cruiser for two minutes. He cannot explain the unsigned log. The jury follows your pen as it moves down the printout, and one juror stops taking notes.",
    "Ferris insists he watched continuously. You play the bodycam showing him at his cruiser for two minutes. He cannot explain the unsigned log. The judge follows your pen as it moves down the printout and writes a note.",
  ],
  [
    "You ask the judge to re-read the reasonable-doubt instruction and the rebuttable presumption. The judge does, slowly, and the jury goes back out. At 6:15 p.m. they ask to see the bodycam again.",
    "You ask the judge to re-read the reasonable-doubt instruction and the rebuttable presumption. The judge does, slowly, and then steps down for a short recess. At 6:15 p.m. the court asks to see the bodycam again.",
  ],
  [
    "You and Raman agree the judge should simply tell the jury to apply the instructions. It is civil and correct, and it leaves the law exactly where the prosecutor wanted it.",
    "You and Raman agree the judge should simply say the court will apply the instructions. It is civil and correct, and it leaves the law exactly where the prosecutor wanted it.",
  ],
  [
    "You and Kessler agree the judge should tell the jury to apply the instructions as given. The answer is correct and unhelpful. Deliberation stretches past six o'clock, and the courthouse lights click off in the hallway.",
    "You and Kessler agree the judge should say the court will apply the instructions as given. The answer is correct and unhelpful. The afternoon stretches past six o'clock, and the courthouse lights click off in the hallway.",
  ],
  [
    "The judge accepts the stipulation and excludes the IOU argument as cumulative. The jury never hears about the loan, but they do hear that Devin took $60. Kessler uses the stipulation in his opening.",
    "The judge accepts the stipulation and excludes the IOU argument as cumulative. The judge never hears about the loan, but does hear that Devin took $60. Kessler uses the stipulation in his opening.",
  ],
  [
    "A lesser included offense lets the jury compromise. Whether to object is a strategy call, and the client should understand the option before the jury charges.",
    "A lesser included offense lets the judge compromise. Whether to object is a strategy call, and the client should understand the option before the instructions.",
  ],
  [
    "The jury is out for two days. Elena sits in the hallway with her mother, rewriting the same sentence on a legal pad. The verdict comes back: not guilty on the felony, guilty on a lesser included misdemeanor.",
    "The judge takes the case under submission for two days. Elena sits in the hallway with her mother, rewriting the same sentence on a legal pad. The ruling comes back: not guilty on the felony, guilty on a lesser included misdemeanor.",
  ],
  [
    "At 5:20 p.m. the jury sends a note asking to see the doorbell video again. The judge reads it aloud.",
    "At 5:20 p.m. the judge asks to see the doorbell video again.",
  ],
  [
    "The jury sends a note. They want one exhibit read back. ${client} looks at the table, then at you. The room is very quiet while the judge decides.",
    "The judge asks for one exhibit to be read back. ${client} looks at the table, then at you. The room is very quiet while the judge decides.",
  ],
  [
    "The judge reads the exhibit and instructs the jury on what it does not prove. The note goes back with the jury, and the instruction goes with it.",
    "The judge reads the exhibit and says what it does not prove. The instruction stays in the record.",
  ],
  [
    "Jury questions are a window into the deliberation. Answer them with the law you want applied, and never guess at the vote.",
    "A question from the bench is a window into the judge's thinking. Answer it with the law you want applied, and never guess at the ruling.",
  ],
  [
    "A jury question is not a verdict and not an error. Treat it as information, not as an emergency.",
    "A question from the bench is not a verdict and not an error. Treat it as information, not as an emergency.",
  ],
  [
    "Jury instructions are the law the jury applies. Counsel must request instructions that fit the facts and object on the record when they are refused.",
    "Jury instructions are the law the court applies. Counsel must request instructions that fit the facts and object on the record when they are refused.",
  ],
  [
    "When a jury reviews evidence, tell them what it does and does not establish. A limiting instruction is a closing argument in miniature.",
    "When the judge reviews evidence, say what it does and does not establish. A limiting instruction is a closing argument in miniature.",
  ],
  [
    "When the jury focuses on one piece of evidence, tell them what it cannot establish.",
    "When the judge focuses on one piece of evidence, say what it cannot establish.",
  ],
  [
    "When a jury doubts who acted, give them the instruction that names the doubt.",
    "When the judge doubts who acted, give the instruction that names the doubt.",
  ],
  [
    "Do not fight the jury's request for information. Shape it instead.",
    "Do not fight the judge's request for information. Shape it instead.",
  ],
  [
    "Blocking a replay the jury asked for makes you look like you have something to hide.",
    "Blocking a replay the judge asked for makes you look like you have something to hide.",
  ],
  [
    "The judge replays the clip and instructs the jury to consider only what it shows: a man at a window, no entry. The foreman writes something down. The jury goes back out with the timeline in hand.",
    "The judge replays the clip and says the court will consider only what it shows: a man at a window, no entry. The judge writes something down and keeps the timeline in hand.",
  ],
  [
    "The judge overrules you and plays the clip twice. Ninety seconds of Elias at a boarded window feels much longer the second time. Two jurors stop watching and look at the defense table instead.",
    "The judge overrules you and plays the clip twice. Ninety seconds of Elias at a boarded window feels much longer the second time. The judge stops watching and looks at the defense table instead.",
  ],
  [
    "Whitlock refuses to stipulate, but the judge notes on the record that the video shows no entry. The jury hears the judge say it, which carries more weight than anything you could say in closing.",
    "Whitlock refuses to stipulate, but the judge notes on the record that the video shows no entry. The judge says it on the record, which carries more weight than anything you could say in closing.",
  ],
  [
    "The prescription is real, but it is not Nia's. The state can still argue she possessed drugs without a valid prescription for herself. The medical story helps the jury and does little for the motion.",
    "The prescription is real, but it is not Nia's. The state can still argue she possessed drugs without a valid prescription for herself. The medical story helps with the judge and does little for the motion.",
  ],
  [
    "At 3:45 p.m. Nate Sobel walks to the witness stand in a borrowed tie and a shirt that does not fit. The jury has already heard the 911 call and seen the doorbell video.",
    "At 3:45 p.m. Nate Sobel walks to the witness stand in a borrowed tie and a shirt that does not fit. The judge has already heard the 911 call and seen the doorbell video.",
  ],
  [
    "At 2:20 p.m. Pruitt takes the stand in a gray cardigan and reads the store's shortage figure without notes. Devin sits very still. The jury has already heard Kessler describe the case as 'a simple matter of trust.'",
    "At 2:20 p.m. Pruitt takes the stand in a gray cardigan and reads the store's shortage figure without notes. Devin sits very still. The judge has already heard Kessler describe the case as 'a simple matter of trust.'",
  ],
  [
    "At 9:10 a.m. the jury of six files in. Renata sits with her hands flat on the table.",
    "At 9:10 a.m. the judge takes the bench. Renata sits with her hands flat on the table.",
  ],
  [
    "Nate admits he never saw Elias break anything. He only heard glass, and he was in the car. Your photo of the outward-broken pane goes up on the screen, and the jury studies it while he talks.",
    "Nate admits he never saw Elias break anything. He only heard glass, and he was in the car. Your photo of the outward-broken pane goes up on the screen, and the judge studies it while he talks.",
  ],
  [
    "Nate says the deal only requires the truth and that he is 'just trying to get home to his kid.' The jury looks at him with sympathy.",
    "Nate says the deal only requires the truth and that he is 'just trying to get home to his kid.' The judge looks at him without expression.",
  ],
  [
    "Nate admits he texted 'don't touch my stuff' that night and said nothing about a break-in. He also admits he never saw Elias touch the window. The jury watches the story change on the stand.",
    "Nate admits he texted 'don't touch my stuff' that night and said nothing about a break-in. He also admits he never saw Elias touch the window. The judge watches the story change on the stand.",
  ],
  [
    "You stipulate that the impact driver and saw are registered to Nate, which is true. Whitlock drops the theft-of-tools theory and the case narrows to entry and intent. The jury will hear what the fight is actually about.",
    "You stipulate that the impact driver and saw are registered to Nate, which is true. Whitlock drops the theft-of-tools theory and the case narrows to entry and intent. The judge will hear what the fight is actually about.",
  ],
  [
    "The judge excludes Nate's recorded statement but allows him to testify live. He must face your cross in front of the jury. The ruling gives you the confrontation you wanted and one fewer document to fight.",
    "The judge excludes Nate's recorded statement but allows him to testify live. He must face your cross in front of the judge. The ruling gives you the confrontation you wanted and one fewer document to fight.",
  ],
  [
    "Elena testifies clearly about the shove and the fear. On cross she admits she was shouting and that she had been drinking. The jury watches her closely. The judge gives the self-defense instruction over the state's objection.",
    "Elena testifies clearly about the shove and the fear. On cross she admits she was shouting and that she had been drinking. The judge watches her closely and gives the self-defense instruction over the state's objection.",
  ],
  [
    "Stipulating to records can save time, but complex medical causation usually needs a witness the jury can hear and the defense can cross-examine.",
    "Stipulating to records can save time, but complex medical causation usually needs a witness the judge can hear and the defense can cross-examine.",
  ],
  [
    "The witness bristles and the jury shifts. The judge sustains an objection and tells you to move on.",
    "The witness bristles and the judge looks up. The judge sustains an objection and tells you to move on.",
  ],
  [
    "The judge overrules you and reads it twice. The jury hears your objection and hears the exhibit again. Neither helps.",
    "The judge overrules you and reads it twice. The judge hears your objection and hears the exhibit again. Neither helps.",
  ],
  [
    "Civility has a place, but the jury's question is your last chance to shape the law they apply.",
    "Civility has a place, but the judge's question is your last chance to shape the law the court applies.",
  ],
  [
    "Ferris says the machine is certified. Your follow-up about the eleven-month-old calibration draws an objection, which the judge sustains. The jury hears the word certified and nothing else.",
    "Ferris says the machine is certified. Your follow-up about the eleven-month-old calibration draws an objection, which the judge sustains. The judge hears the word certified and nothing else.",
  ],
  [
    "You ask three questions, then sit down. The jury is left with a polite officer and a defendant in scrubs who said nothing.",
    "You ask three questions, then sit down. The judge is left with a polite officer and a defendant in scrubs who said nothing.",
  ],
  [
    "You tell the judge the stop is not worth the court's time. Bias in your favor rises, and the breath result stays in without argument. Your cross of Ferris will be cleaner, but the 0.09 now has a free path to the jury.",
    "You tell the judge the stop is not worth the court's time. Bias in your favor rises, and the breath result stays in without argument. Your cross of Ferris will be cleaner, but the 0.09 now has a free path to the judge.",
  ],
  [
    "You keep the missing log as a surprise. The judge allows you to raise it, but without an expert you cannot show what the gap means. The officer calls it a clerical oversight and the jury accepts him.",
    "You keep the missing log as a surprise. The judge allows you to raise it, but without an expert you cannot show what the gap means. The officer calls it a clerical oversight and the judge accepts him.",
  ],
  [
    "Pruitt admits she counted alone on the three largest shortage days and cannot explain the $200 bag that turned up later. She says the bag was 'a mistake.' The jury's eyes move from her to Devin and stay there.",
    "Pruitt admits she counted alone on the three largest shortage days and cannot explain the $200 bag that turned up later. She says the bag was 'a mistake.' The judge's eyes move from her to Devin and stay there.",
  ],
  [
    "She denies any anger and produces a written warning she gave Devin months earlier, which you have never seen. The judge admits it. Your motive theory survives, but the jury now has a reason to dislike your client.",
    "She denies any anger and produces a written warning she gave Devin months earlier, which you have never seen. The judge admits it. Your motive theory survives, but the judge now has a reason to dislike your client.",
  ],
  [
    "Three questions, then you sit. The jury hears an assistant manager who admits the $60 loan and nothing more.",
    "Three questions, then you sit. The judge hears an assistant manager who admits the $60 loan and nothing more.",
  ],
  [
    "The judge denies the motion without prejudice, but the ruling is useful: the court thinks a jury should decide.",
    "The judge denies the motion without prejudice, but the ruling is useful: the court thinks the case should go to trial.",
  ],
  [
    "How do you argue the jury should be instructed on the note?",
    "How do you argue the judge should answer the question?",
  ],
  ["How do you ask the judge to answer the jury's note?", "How do you ask the judge to answer the question?"],
  [
    "Brevity is powerful when it leaves the jury with your best fact. It is a gift when it leaves them with the state's.",
    "Brevity is powerful when it leaves the judge with your best fact. It is a gift when it leaves the court with the state's.",
  ],
  [
    "A stipulation controls the damage but cannot undo it. Weigh whether the fact you concede is the fact the jury will remember.",
    "A stipulation controls the damage but cannot undo it. Weigh whether the fact you concede is the fact the judge will remember.",
  ],
  [
    "Cross should build one clear contradiction, then stop. Jurors remember what they saw, not the number of questions you asked.",
    "Cross should build one clear contradiction, then stop. The judge remembers what was said, not the number of questions you asked.",
  ],
  [
    "Credibility attacks must be tied to a fact the jury cares about. Otherwise you look like the aggressor.",
    "Credibility attacks must be tied to a fact the judge cares about. Otherwise you look like the aggressor.",
  ],
  [
    "Stop while you are ahead. A short cross the jury understood beats a long one they forgot.",
    "Stop while you are ahead. A short cross the judge understood beats a long one the court forgot.",
  ],
  [
    "A mistrial motion is not a do-over. Without a legal defect, it just tells the jury the defense is worried.",
    "A mistrial motion is not a do-over. Without a legal defect, it just tells the judge the defense is worried.",
  ],
  [
    "If the theory does not fit on one page, the jury will not be able to hold it either.",
    "If the theory does not fit on one page, the judge will not be able to hold it either.",
  ],
  [
    "You agree to the facts nobody contests and save the jury an hour of boring proof.",
    "You agree to the facts nobody contests and save the judge an hour of boring proof.",
  ],
  [
    "You take the witness to the report, then to the video, then to the missing nine minutes. The witness cannot fill the gap. The jury hears it twice.",
    "You take the witness to the report, then to the video, then to the missing nine minutes. The witness cannot fill the gap. The judge hears it twice.",
  ],
  [
    "Ask for an explanation. The judge decides the law; the jury decides the facts.",
    "Ask for an explanation. In a bench trial the judge decides the law and the facts.",
  ],
  ["The jury is seated. The prosecutor gives an opening", "The judge takes the bench and no jury is seated. The prosecutor gives an opening"],
  [
    "The jury comes back. The judge reads the verdict on the {charge} charge and sets a sentencing date.",
    "The judge returns to the bench and reads the ruling on the {charge} charge and sets a sentencing date.",
  ],
  [
    "The state calls its first witness. The direct examination is smooth, and the timeline is clean until the moment the witness reaches the search. There, the story skips forward. The jury is taking notes.",
    "The state calls its first witness. The direct examination is smooth, and the timeline is clean until the moment the witness reaches the search. There, the story skips forward. The judge is taking notes.",
  ],
  ["Technically bold, confusing to a jury", "Technically bold, confusing to the judge"],
  ["The jury is seated.", "The judge takes the bench and no jury is seated."],
];

/** Rewrite one piece of authored text for a bench trial. */
export function benchText(text: string): string {
  let next = text;
  for (const [from, to] of SWAPS) {
    if (next.includes(from)) next = next.split(from).join(to);
  }
  return next;
}

function benchChoice(choice: Choice): Choice {
  return {
    ...choice,
    label: benchText(choice.label),
    detail: benchText(choice.detail),
    outcome: benchText(choice.outcome),
    lesson: benchText(choice.lesson),
  };
}

/** Rewrite a beat for a bench trial, so later screens and the log agree. */
export function benchBeat(beat: Beat): Beat {
  return {
    ...beat,
    scene: benchText(beat.scene),
    question: benchText(beat.question),
    choices: beat.choices.map(benchChoice),
  };
}

export function isBench(config: RunConfig): boolean {
  return config.trial === "bench";
}
