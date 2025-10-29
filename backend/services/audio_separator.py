import os
import torch
import logging
from pathlib import Path
from typing import Dict, List
import subprocess

logger = logging.getLogger(__name__)

class AudioSeparator:
    """
    Audio separation service using Demucs AI model
    """
    
    def __init__(self, model_name: str = "htdemucs"):
        """
        Initialize the audio separator
        
        Args:
            model_name: Name of the Demucs model to use
        """
        self.model_name = model_name
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        logger.info(f"AudioSeparator initialized with model: {model_name}, device: {self.device}")
    
    async def separate(
        self,
        input_path: str,
        output_dir: str,
        separation_type: str = "4stems"
    ) -> Dict[str, str]:
        """
        Separate audio into stems
        
        Args:
            input_path: Path to input audio file
            output_dir: Directory to save output stems
            separation_type: "2stems" or "4stems"
        
        Returns:
            Dictionary mapping stem names to file paths
        """
        try:
            logger.info(f"Starting separation: {input_path}")
            
            # Determine model based on separation type
            model = "htdemucs" if separation_type == "4stems" else "htdemucs"
            
            # Run Demucs separation
            # Command: demucs -n htdemucs --out output_dir input_file
            cmd = [
                "demucs",
                "-n", model,
                "--out", output_dir,
                "--device", self.device,
                input_path
            ]
            
            logger.info(f"Running command: {' '.join(cmd)}")
            
            # Execute Demucs
            process = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            
            stdout, stderr = process.communicate()
            
            if process.returncode != 0:
                logger.error(f"Demucs error: {stderr}")
                raise Exception(f"Separation failed: {stderr}")
            
            logger.info("Separation completed successfully")
            
            # Find output files
            # Demucs creates: output_dir/model_name/track_name/stem.wav
            input_filename = Path(input_path).stem
            stems_dir = Path(output_dir) / model / input_filename
            
            # Map stem files
            stems = {}
            
            if separation_type == "4stems":
                stem_names = ["vocals", "drums", "bass", "other"]
            else:
                stem_names = ["vocals", "no_vocals"]
            
            for stem_name in stem_names:
                stem_file = stems_dir / f"{stem_name}.wav"
                if stem_file.exists():
                    # Move to output directory root for easier access
                    new_path = Path(output_dir) / f"{stem_name}.wav"
                    stem_file.rename(new_path)
                    stems[stem_name] = str(new_path)
                    logger.info(f"Stem created: {stem_name}")
            
            # Create "instruments" stem (combination of drums, bass, other)
            if separation_type == "4stems":
                instruments_path = self._create_instruments_stem(
                    stems.get("drums"),
                    stems.get("bass"),
                    stems.get("other"),
                    Path(output_dir) / "instruments.wav"
                )
                if instruments_path:
                    stems["instruments"] = instruments_path
            
            return stems
            
        except Exception as e:
            logger.error(f"Separation error: {str(e)}")
            raise
    
    def _create_instruments_stem(
        self,
        drums_path: str,
        bass_path: str,
        other_path: str,
        output_path: Path
    ) -> str:
        """
        Combine drums, bass, and other stems into a single instruments track
        
        Args:
            drums_path: Path to drums stem
            bass_path: Path to bass stem
            other_path: Path to other stem
            output_path: Path to save combined instruments
        
        Returns:
            Path to instruments stem
        """
        try:
            # Use ffmpeg to mix the stems
            cmd = [
                "ffmpeg",
                "-i", drums_path,
                "-i", bass_path,
                "-i", other_path,
                "-filter_complex", "[0:a][1:a][2:a]amix=inputs=3:duration=longest",
                "-y",
                str(output_path)
            ]
            
            process = subprocess.run(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            
            if process.returncode == 0:
                logger.info("Instruments stem created successfully")
                return str(output_path)
            else:
                logger.warning(f"Failed to create instruments stem: {process.stderr}")
                return None
                
        except Exception as e:
            logger.error(f"Error creating instruments stem: {str(e)}")
            return None
    
    def get_available_models(self) -> List[str]:
        """Get list of available Demucs models"""
        return [
            "htdemucs",
            "htdemucs_ft",
            "htdemucs_6s",
            "mdx",
            "mdx_extra"
        ]
