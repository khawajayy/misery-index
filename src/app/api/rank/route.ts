import { NextResponse } from 'next/server';
import { savePost } from '@/lib/db';

// Mock LLM safety / scoring logic
function analyzeRant(content: string) {
  const lowerContent = content.toLowerCase();
  
  // Basic Safety Filter
  const unsafeWords = ['kill', 'murder', 'bomb', 'illegal'];
  const isUnsafe = unsafeWords.some(word => lowerContent.includes(word));
  if (isUnsafe) {
    return { error: "Your day isn't bad, it's just illegal." };
  }

  // Scoring Logic based on keywords & length + random noise
  let rawScore = 10; // base score
  rawScore += Math.min(20, content.length / 10); // up to 20 pts for length
  
  const highImpactWords = ['fired', 'breakup', 'hospital', 'stolen', 'crashed'];
  const mediumImpactWords = ['rain', 'spilled', 'traffic', 'late', 'rude'];

  let impactCount = 0;
  highImpactWords.forEach(word => { if (lowerContent.includes(word)) { rawScore += 25; impactCount++; } });
  mediumImpactWords.forEach(word => { if (lowerContent.includes(word)) { rawScore += 10; impactCount++; } });

  // Add random variance (+/- 15)
  rawScore += (Math.random() * 30 - 15);
  
  // Cap between 1 and 100
  const finalScore = Math.max(1, Math.min(100, Math.round(rawScore)));

  // Generate Witty Verdict
  let verdict = "A mediocre tragedy.";
  if (finalScore >= 90) {
    verdict = "The universe has personally requested your resignation.";
  } else if (finalScore >= 75) {
    verdict = "Even the void is cringing at your misfortune.";
  } else if (finalScore >= 50) {
    verdict = "A solid, respectable amount of suffering. Well done.";
  } else if (finalScore >= 30) {
    verdict = "Mildly annoying. Mostly you're just whining.";
  } else {
    verdict = "Did you stub your toe? Grow up.";
  }
  
  if (impactCount === 0 && finalScore > 50) {
      verdict = "Your sheer volume of words forces me to pity you.";
  }

  return { score: finalScore, verdict };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nickname, rant } = body;

    if (!nickname || !rant) {
      return NextResponse.json({ error: 'Nickname and rant are required.' }, { status: 400 });
    }

    if (rant.length < 10) {
      return NextResponse.json({ error: 'Your rant is too short to be considered a real problem.' }, { status: 400 });
    }

    const analysis = analyzeRant(rant);

    if (analysis.error) {
      return NextResponse.json({ error: analysis.error }, { status: 400 });
    }

    const newPost = {
      id: crypto.randomUUID(),
      nickname: nickname.trim(),
      content: rant.trim(),
      score: analysis.score as number,
      verdict: analysis.verdict as string,
      sucksCount: 0,
      createdAt: new Date().toISOString()
    };

    savePost(newPost);

    return NextResponse.json({ success: true, post: newPost }, { status: 201 });
    
  } catch (error) {
    console.error("Rank api error:", error);
    return NextResponse.json({ error: 'Failed to process rant.' }, { status: 500 });
  }
}
