class SHLRecommenderError(Exception):
    pass

class CatalogLoadError(SHLRecommenderError):
    pass

class EmbeddingError(SHLRecommenderError):
    pass

class RetrievalError(SHLRecommenderError):
    pass

class LLMError(SHLRecommenderError):
    pass

class AgentError(SHLRecommenderError):
    pass